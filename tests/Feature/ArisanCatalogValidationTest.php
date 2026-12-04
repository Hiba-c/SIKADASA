<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Account;
use App\Models\ArisanCycle;
use App\Models\ArisanPayout;
use App\Models\Member;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ArisanCatalogValidationTest extends TestCase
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

    public function test_arisan_cycle_requires_valid_name_contribution_date_and_participants(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $this->actingAs($ketua)->post('/arisan', [
            'name' => '',
            'contribution_amount' => '0',
            'started_at' => 'not-a-date',
            'member_ids' => [],
        ])->assertSessionHasErrors(['name', 'contribution_amount', 'started_at', 'member_ids']);

        $this->post('/arisan', [
            'name' => str_repeat('A', 151),
            'contribution_amount' => '10.001',
            'started_at' => '2026-11-29',
            'member_ids' => [],
        ])->assertSessionHasErrors(['name', 'contribution_amount', 'member_ids']);

        $this->assertSame(0, ArisanCycle::query()->count());
    }

    public function test_arisan_cycle_rejects_duplicate_and_nonexistent_member_ids(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $member = Member::factory()->create();
        $payload = [
            'name' => 'Siklus Validasi',
            'contribution_amount' => '10000',
            'started_at' => '2026-11-29',
        ];

        $this->actingAs($ketua)->post('/arisan', $payload + ['member_ids' => [$member->id, $member->id]])
            ->assertSessionHasErrors('member_ids.1');
        $this->post('/arisan', $payload + ['member_ids' => [999999]])
            ->assertSessionHasErrors('member_ids.0');
        $this->assertSame(0, ArisanCycle::query()->count());
    }

    public function test_arisan_payment_rejects_a_member_outside_the_cycle(): void
    {
        $user = User::factory()->create(['role' => UserRole::Bendahara]);
        $participantMember = Member::factory()->create();
        $otherMember = Member::factory()->create();
        $cycle = ArisanCycle::query()->create([
            'cycle_number' => 'ARS-OUTSIDE-001',
            'name' => 'Siklus Peserta Uji',
            'contribution_amount' => '10000.00',
            'status' => 'active',
            'started_at' => '2026-11-01',
            'created_by' => $user->id,
        ]);
        $cycle->participants()->create(['member_id' => $participantMember->id]);
        $round = $cycle->rounds()->create([
            'round_number' => 1,
            'round_date' => '2026-11-01',
            'status' => 'open',
        ]);

        $this->actingAs($user)->post("/arisan/rounds/{$round->id}/payments", [
            'participant_id' => $otherMember->id,
            'payment_date' => '2026-11-01',
        ])->assertNotFound();
        $this->assertSame(0, $round->payments()->count());
    }

    public function test_arisan_payout_validates_date_and_requires_chairperson(): void
    {
        $ketua = User::factory()->create(['role' => UserRole::Ketua]);
        $bendahara = User::factory()->create(['role' => UserRole::Bendahara]);
        $member = Member::factory()->create();
        $cycle = ArisanCycle::query()->create([
            'cycle_number' => 'ARS-PAYOUT-001',
            'name' => 'Siklus Payout Uji',
            'contribution_amount' => '10000.00',
            'status' => 'active',
            'started_at' => '2026-11-01',
            'created_by' => $ketua->id,
        ]);
        $participant = $cycle->participants()->create(['member_id' => $member->id]);
        $round = $cycle->rounds()->create([
            'round_number' => 1,
            'round_date' => '2026-11-01',
            'status' => 'drawn',
            'winner_participant_id' => $participant->id,
            'total_collected' => '10000.00',
        ]);
        $payout = ArisanPayout::query()->create([
            'round_id' => $round->id,
            'winner_participant_id' => $participant->id,
            'payout_number' => 'ARP-PAYOUT-001',
            'amount' => '10000.00',
            'payout_date' => '2026-11-01',
            'status' => 'pending',
            'created_by' => $ketua->id,
        ]);

        $this->actingAs($bendahara)->post("/arisan/payouts/{$payout->id}/pay", [
            'payout_date' => '2026-11-02',
        ])->assertForbidden();
        $this->actingAs($ketua)->post("/arisan/payouts/{$payout->id}/pay", [
            'payout_date' => 'invalid-date',
        ])->assertSessionHasErrors('payout_date');
        $this->assertSame('pending', $payout->fresh()->status);
    }

    public function test_bendahara_cannot_create_or_draw_arisan_cycle(): void
    {
        $bendahara = User::factory()->create(['role' => UserRole::Bendahara]);
        $member = Member::factory()->create();
        $cycle = ArisanCycle::query()->create([
            'cycle_number' => 'ARS-ROLE-001',
            'name' => 'Siklus Role Uji',
            'contribution_amount' => '10000.00',
            'status' => 'active',
            'started_at' => '2026-11-01',
        ]);
        $round = $cycle->rounds()->create(['round_number' => 1, 'round_date' => '2026-11-01', 'status' => 'open']);

        $this->actingAs($bendahara)->post('/arisan', [
            'name' => 'Tidak boleh dibuat',
            'contribution_amount' => '10000',
            'started_at' => '2026-11-01',
            'member_ids' => [$member->id],
        ])->assertForbidden();
        $this->post("/arisan/rounds/{$round->id}/draw")->assertForbidden();
        $this->assertSame('open', $round->fresh()->status->value);
    }
}
