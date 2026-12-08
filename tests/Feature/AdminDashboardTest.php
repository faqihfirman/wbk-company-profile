<?php

namespace Tests\Feature;

use App\Filament\Widgets\ContentOverview;
use App\Filament\Widgets\LatestRfqRequests;
use App\Filament\Widgets\RfqStatusChart;
use App\Filament\Widgets\RfqTrendChart;
use App\Models\RfqRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class AdminDashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_dashboard_renders_with_widgets(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/admin')
            ->assertOk()
            ->assertSee('Dashboard')
            ->assertSeeLivewire(ContentOverview::class)
            ->assertSeeLivewire(LatestRfqRequests::class);
    }

    public function test_widgets_render_standalone(): void
    {
        $this->actingAs(User::factory()->create());

        Livewire::test(ContentOverview::class)->assertOk();
        Livewire::test(LatestRfqRequests::class)->assertOk();
        Livewire::test(RfqTrendChart::class)->assertOk();
        Livewire::test(RfqStatusChart::class)->assertOk();
    }

    public function test_charts_render_with_rfq_data(): void
    {
        $this->actingAs(User::factory()->create());
        RfqRequest::create([
            'name' => 'Budi', 'company' => 'PT A', 'email' => 'b@a.test', 'phone' => '08123',
            'building_type' => 'pabrik', 'location' => 'Bekasi', 'message' => 'Halo',
        ]);

        Livewire::test(RfqTrendChart::class)->assertOk();
        Livewire::test(RfqStatusChart::class)->assertOk();
        Livewire::test(ContentOverview::class)->assertSee('RFQ Baru');
    }
}
