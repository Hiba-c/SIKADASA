<?php

namespace Tests\Feature;

use App\Enums\LoanStatus;
use App\Enums\UserRole;
use App\Models\Loan;
use App\Models\LoanInstallment;
use App\Models\Member;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class InstallmentCatalogValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_installment_payment_requires_target_scope_amount_and_valid_date(): void
    {
        $user = User::factory()->create(['role' => UserRole::Bendahara]);
        $loan = Loan::factory()->create([
            'member_id' => Member::factory()->create()->id,
            'status' => LoanStatus::Active,
        ]);

        $this->actingAs($user)->post("/loans/{$loan->id}/payments", [
            'payment_scope' => 'installment',
            'amount' => '0',
            'payment_date' => 'not-a-date',
        ])->assertSessionHasErrors(['installment_id', 'amount', 'payment_date']);

        $this->post("/loans/{$loan->id}/payments", [
            'payment_scope' => 'invalid-scope',
            'installment_id' => 'bad-id',
            'amount' => '10.001',
            'payment_date' => 'not-a-date',
        ])->assertSessionHasErrors(['payment_scope', 'installment_id', 'amount', 'payment_date']);

        $this->assertSame(0, $loan->payments()->count());
    }

    public function test_guest_cannot_post_payment_and_wrong_installment_is_not_changed(): void
    {
        $member = Member::factory()->create();
        $loan = Loan::factory()->create([
            'member_id' => $member->id,
            'status' => LoanStatus::Active,
        ]);
        $installment = LoanInstallment::query()->create([
            'loan_id' => $loan->id,
            'installment_number' => 1,
            'due_date' => '2026-11-01',
            'principal_due' => '50000.00',
            'service_due' => '500.00',
            'principal_paid' => '0.00',
            'service_paid' => '0.00',
            'status' => 'unpaid',
        ]);

        $this->post("/loans/{$loan->id}/payments", [])->assertRedirect('/login');

        $user = User::factory()->create();
        $this->actingAs($user)->post("/loans/{$loan->id}/payments", [
            'payment_scope' => 'installment',
            'installment_id' => 999999,
            'amount' => '50500',
            'payment_date' => '2026-11-01',
        ])->assertSessionHasErrors('installment_id');

        $this->assertSame('unpaid', $installment->fresh()->status->value);
        $this->assertSame(0, $loan->payments()->count());
    }
}
