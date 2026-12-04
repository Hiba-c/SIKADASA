<?php

namespace Tests\Feature;

use App\Enums\LoanStatus;
use App\Enums\UserRole;
use App\Models\Loan;
use App\Models\Member;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LoanCatalogValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_loan_application_rejects_unknown_member_and_invalid_date(): void
    {
        $user = User::factory()->create(['role' => UserRole::Bendahara]);
        $this->actingAs($user)->post('/loans', [
            'member_id' => 999999,
            'principal_amount' => '100000',
            'installment_count' => 2,
            'application_date' => 'not-a-date',
        ])->assertSessionHasErrors(['member_id', 'application_date']);

        $this->assertSame(0, Loan::query()->count());
    }

    public function test_approved_or_rejected_loan_cannot_be_approved_or_rejected_again(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $member = Member::factory()->create();
        $approved = Loan::factory()->create(['member_id' => $member->id, 'status' => LoanStatus::Approved]);
        $rejected = Loan::factory()->create(['member_id' => $member->id, 'status' => LoanStatus::Rejected]);

        $this->actingAs($ketua)->post("/loans/{$approved->id}/approve")->assertSessionHasErrors('loan');
        $this->post("/loans/{$approved->id}/reject")->assertSessionHasErrors('loan');
        $this->post("/loans/{$rejected->id}/approve")->assertSessionHasErrors('loan');
        $this->post("/loans/{$rejected->id}/reject")->assertSessionHasErrors('loan');
        $this->assertSame(LoanStatus::Approved, $approved->fresh()->status);
        $this->assertSame(LoanStatus::Rejected, $rejected->fresh()->status);
    }

    public function test_disbursement_requires_a_valid_date_and_approval_role_is_restricted(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $bendahara = User::factory()->create(['role' => UserRole::Bendahara]);
        $member = Member::factory()->create();
        $loan = Loan::factory()->create(['member_id' => $member->id, 'status' => LoanStatus::Approved]);

        $this->actingAs($bendahara)->get('/loans/approvals')->assertForbidden();
        $this->post("/loans/{$loan->id}/approve")->assertForbidden();
        $this->actingAs($ketua)->post("/loans/{$loan->id}/disburse", [
            'disbursed_at' => 'not-a-date',
        ])->assertSessionHasErrors('disbursed_at');
        $this->assertSame(LoanStatus::Approved, $loan->fresh()->status);
        $this->assertSame(0, $loan->installments()->count());
    }
}
