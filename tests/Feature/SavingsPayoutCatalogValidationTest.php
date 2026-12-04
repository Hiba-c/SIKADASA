<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Account;
use App\Models\Member;
use App\Models\SavingsAccount;
use App\Models\SavingsPayoutBatch;
use App\Models\User;
use App\Services\HijriCalendarService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SavingsPayoutCatalogValidationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        foreach ([
            ['1001', 'Kas Kelompok', 'asset'],
            ['1101', 'Piutang Pinjaman', 'asset'],
            ['2001', 'Kewajiban Tabungan Anggota', 'liability'],
            ['2101', 'Kewajiban Arisan Anggota', 'liability'],
            ['4001', 'Pendapatan Jasa Pinjaman', 'income'],
            ['4002', 'Pendapatan Iuran dan Lainnya', 'income'],
            ['5001', 'Beban Operasional', 'expense'],
        ] as [$code, $name, $type]) {
            Account::query()->create([
                'account_code' => $code,
                'account_name' => $name,
                'account_type' => $type,
                'is_active' => true,
            ]);
        }
    }

    public function test_payout_rejects_missing_non_numeric_out_of_range_year_and_invalid_date(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $this->actingAs($ketua)->post('/savings/payouts', [
            'hijri_year' => '',
            'payout_date' => 'not-a-date',
        ])->assertSessionHasErrors(['hijri_year', 'payout_date']);

        $this->post('/savings/payouts', ['hijri_year' => 'bukan-angka'])
            ->assertSessionHasErrors('hijri_year');
        $this->post('/savings/payouts', ['hijri_year' => 1299])
            ->assertSessionHasErrors('hijri_year');
        $this->post('/savings/payouts', ['hijri_year' => 1601])
            ->assertSessionHasErrors('hijri_year');
        $this->assertSame(0, SavingsPayoutBatch::query()->count());
    }

    public function test_payout_rejects_duplicate_year_and_confirmation_date_outside_allowed_range(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $upcoming = app(HijriCalendarService::class)->nextPayout();
        $member = Member::factory()->create();
        SavingsAccount::query()->create(['member_id' => $member->id, 'current_balance' => '100.00']);
        $this->actingAs($ketua)->post('/savings/payouts', [
            'hijri_year' => $upcoming['hijri_year'],
            'payout_date' => now()->addYears(5)->toDateString(),
        ])->assertSessionHasErrors('payout_date');

        $this->post('/savings/payouts', [
            'hijri_year' => $upcoming['hijri_year'],
            'payout_date' => $upcoming['payout_date'],
        ])->assertRedirect();
        $this->post('/savings/payouts', [
            'hijri_year' => $upcoming['hijri_year'],
            'payout_date' => $upcoming['payout_date'],
        ])->assertSessionHasErrors('hijri_year');
        $this->assertSame(1, SavingsPayoutBatch::query()->count());
    }

    public function test_payout_processing_requires_explicit_confirmation_and_does_not_change_batch(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $bendahara = User::factory()->create(['role' => UserRole::Bendahara]);
        $member = Member::factory()->create();
        SavingsAccount::query()->create(['member_id' => $member->id, 'current_balance' => '100.00']);
        $upcoming = app(HijriCalendarService::class)->nextPayout();
        $this->actingAs($ketua)->post('/savings/payouts', [
            'hijri_year' => $upcoming['hijri_year'],
            'payout_date' => $upcoming['payout_date'],
        ])->assertRedirect();
        $batch = SavingsPayoutBatch::query()->firstOrFail();
        $this->post("/savings/payouts/{$batch->id}/approve")->assertRedirect();

        $this->actingAs($bendahara)->post("/savings/payouts/{$batch->id}/process", [
            'confirmation' => '0',
        ])->assertSessionHasErrors('confirmation');
        $this->assertSame('approved', $batch->fresh()->status->value);
        $this->assertSame('0.00', $batch->fresh()->total_paid);
    }
}
