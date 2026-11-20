<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_the_welcome_page_explains_the_system_and_links_to_login(): void
    {
        $response = $this->get('/');

        $response->assertOk()
            ->assertSee('Kelola keuangan Dasawisma dengan lebih mudah')
            ->assertSee('Tabungan anggota', false)
            ->assertSee('href="/login"', false);
    }

    public function test_authenticated_users_are_redirected_to_the_dashboard_from_the_welcome_page(): void
    {
        $this->actingAs(new \App\Models\User())
            ->get('/')
            ->assertRedirect('/dashboard');
    }
}
