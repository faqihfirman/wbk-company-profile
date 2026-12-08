<?php

namespace Tests\Feature;

use App\Mail\RfqReceived;
use App\Models\Article;
use App\Models\Certification;
use App\Models\Project;
use App\Models\RfqRequest;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicSiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    private function project(array $over = []): Project
    {
        return Project::create($over + [
            'name' => 'Gudang A', 'slug' => 'gudang-a', 'building_type' => 'pergudangan',
            'location' => 'Bekasi', 'year' => 2025, 'description' => 'desc', 'status' => 'published',
        ]);
    }

    private function rfq(array $over = []): array
    {
        return $over + [
            'name' => 'Budi', 'email' => 'budi@example.com', 'phone' => '0812-3456-789',
            'building_type' => 'pabrik', 'message' => 'Butuh pabrik 2000 m2.',
        ];
    }

    public function test_static_pages_render(): void
    {
        foreach ([
            '/' => 'Home', '/tentang' => 'About',
            '/portofolio' => 'Portfolio/Index', '/artikel' => 'Articles/Index', '/sertifikasi' => 'Certifications',
            '/mitra-klien' => 'Partners', '/kontak' => 'Contact',
        ] as $path => $component) {
            $this->get($path)->assertOk()->assertInertia(fn (Assert $p) => $p->component($component));
        }
    }

    public function test_home_shows_at_most_four_certifications_and_reports_the_total(): void
    {
        foreach (range(1, 6) as $i) {
            Certification::create(['name' => "Dokumen {$i}", 'number' => "NO-{$i}", 'issued_at' => '2026-01-01', 'sort_order' => $i]);
        }

        $this->get('/')->assertInertia(fn (Assert $p) => $p->has('certifications', 4)->where('certificationsTotal', 6));
    }

    public function test_certification_status_follows_the_validity_period(): void
    {
        $base = ['number' => 'NO-1', 'issued_at' => '2020-01-01'];
        Certification::create($base + ['name' => 'Tetap', 'sort_order' => 1]);
        Certification::create($base + ['name' => 'Lama', 'valid_until' => now()->addYear(), 'sort_order' => 2]);
        Certification::create($base + ['name' => 'Segera', 'valid_until' => now()->addDays(30), 'sort_order' => 3]);
        Certification::create($base + ['name' => 'Habis', 'valid_until' => now()->subDay(), 'sort_order' => 4]);

        $this->get('/sertifikasi')->assertInertia(fn (Assert $p) => $p
            ->where('certifications.data.0.status', 'active')
            ->where('certifications.data.1.status', 'active')
            ->where('certifications.data.2.status', 'expiring')
            ->where('certifications.data.3.status', 'expired')
            ->where('certifications.data.3.status_label', 'Kedaluwarsa'));
    }

    public function test_certifications_page_paginates_and_summarises_all_documents(): void
    {
        foreach (range(1, 12) as $i) {
            Certification::create(['name' => "Dokumen {$i}", 'number' => "NO-{$i}", 'issued_at' => '2026-01-01', 'sort_order' => $i]);
        }

        $this->get('/sertifikasi')->assertInertia(fn (Assert $p) => $p->has('certifications.data', 10)->where('summary', ['total' => 12, 'active' => 12]));
        $this->get('/sertifikasi?page=2')->assertInertia(fn (Assert $p) => $p->has('certifications.data', 2));
    }

    public function test_old_services_url_redirects_to_the_home_section(): void
    {
        $this->get('/layanan')->assertRedirect('/#layanan')->assertStatus(301);
    }

    public function test_portfolio_hides_drafts_and_filters_by_type(): void
    {
        $this->project();
        $this->project(['name' => 'Draf', 'slug' => 'draf', 'status' => 'draft']);
        $this->project(['name' => 'Pabrik B', 'slug' => 'pabrik-b', 'building_type' => 'pabrik']);

        $this->get('/portofolio')->assertInertia(fn (Assert $p) => $p->has('projects.data', 2));
        $this->get('/portofolio?jenis=pabrik')->assertInertia(fn (Assert $p) => $p->has('projects.data', 1)->where('filter', 'pabrik'));
        $this->get('/portofolio/draf')->assertNotFound();
        $this->get('/portofolio/gudang-a')->assertOk();
    }

    public function test_portfolio_filters_by_year_and_lists_available_years(): void
    {
        $this->project();
        $this->project(['name' => 'Pabrik B', 'slug' => 'pabrik-b', 'building_type' => 'pabrik', 'year' => 2023]);
        $this->project(['name' => 'Draf', 'slug' => 'draf', 'status' => 'draft', 'year' => 2020]);

        $this->get('/portofolio')->assertInertia(fn (Assert $p) => $p->has('projects.data', 2)->where('years', [2025, 2023])->where('year', null));
        $this->get('/portofolio?tahun=2023')->assertInertia(fn (Assert $p) => $p->has('projects.data', 1)->where('year', 2023));
        $this->get('/portofolio?tahun=2020')->assertInertia(fn (Assert $p) => $p->has('projects.data', 2)->where('year', null));
        $this->get('/portofolio?jenis=pabrik&tahun=2025')->assertInertia(fn (Assert $p) => $p->has('projects.data', 0));
    }

    public function test_articles_filter_by_month_and_list_available_months(): void
    {
        Article::create(['title' => 'Okt', 'slug' => 'okt', 'status' => 'published', 'published_at' => '2026-10-11 09:00:00', 'body' => 'x']);
        Article::create(['title' => 'Sep A', 'slug' => 'sep-a', 'status' => 'published', 'published_at' => '2026-09-18 09:00:00', 'body' => 'x']);
        Article::create(['title' => 'Sep B', 'slug' => 'sep-b', 'status' => 'published', 'published_at' => '2026-09-04 09:00:00', 'body' => 'x']);
        Article::create(['title' => 'Draf', 'slug' => 'draf', 'status' => 'draft', 'published_at' => '2026-08-01 09:00:00', 'body' => 'x']);

        $this->get('/artikel')->assertInertia(fn (Assert $p) => $p->has('articles.data', 3)->where('months', ['2026-10', '2026-09'])->where('month', null));
        $this->get('/artikel?bulan=2026-09')->assertInertia(fn (Assert $p) => $p->has('articles.data', 2)->where('month', '2026-09'));
        $this->get('/artikel?bulan=2026-08')->assertInertia(fn (Assert $p) => $p->has('articles.data', 3)->where('month', null));
        $this->get('/artikel?bulan=bukan-bulan')->assertInertia(fn (Assert $p) => $p->has('articles.data', 3)->where('month', null));
    }

    public function test_soft_deleted_project_is_hidden(): void
    {
        $this->project()->delete();

        $this->get('/portofolio/gudang-a')->assertNotFound();
    }

    public function test_article_visibility_and_body_is_sanitised(): void
    {
        Article::create(['title' => 'Live', 'slug' => 'live', 'status' => 'published', 'published_at' => now()->subDay(),
            'body' => '<p>ok</p><script>alert(1)</script>']);
        Article::create(['title' => 'Future', 'slug' => 'future', 'status' => 'published', 'published_at' => now()->addDay(), 'body' => 'x']);

        $this->get('/artikel/future')->assertNotFound();
        $this->get('/artikel/live')->assertOk()->assertInertia(
            fn (Assert $p) => $p->where('article.body', fn ($b) => str_contains($b, 'ok') && ! str_contains($b, '<script'))
        );
    }

    public function test_rfq_is_saved_and_emailed(): void
    {
        Mail::fake();

        $this->post('/kontak/rfq', $this->rfq())->assertRedirect()->assertSessionHas('success');

        $this->assertDatabaseHas('rfq_requests', ['email' => 'budi@example.com', 'status' => 'baru']);
        Mail::assertSent(RfqReceived::class);
    }

    public function test_rfq_validation_errors(): void
    {
        $this->post('/kontak/rfq', ['name' => ''])
            ->assertSessionHasErrors(['name', 'email', 'phone', 'building_type', 'message']);

        $this->assertDatabaseCount('rfq_requests', 0);
    }

    public function test_rfq_honeypot_is_silently_dropped(): void
    {
        Mail::fake();

        $this->post('/kontak/rfq', $this->rfq(['website' => 'http://spam.test']))->assertSessionHasErrors('website');

        $this->assertDatabaseCount('rfq_requests', 0);
        Mail::assertNothingSent();
    }

    public function test_rfq_is_rate_limited(): void
    {
        Mail::fake();

        foreach (range(1, 5) as $_) {
            $this->post('/kontak/rfq', $this->rfq())->assertRedirect();
        }

        $this->post('/kontak/rfq', $this->rfq())->assertStatus(429);
        $this->assertSame(5, RfqRequest::count());
    }

    public function test_rfq_survives_mail_failure(): void
    {
        Mail::shouldReceive('to->send')->andThrow(new \RuntimeException('smtp down'));

        $this->post('/kontak/rfq', $this->rfq())->assertRedirect()->assertSessionHas('success');
        $this->assertDatabaseCount('rfq_requests', 1);
    }

    public function test_sitemap_and_robots(): void
    {
        $this->project();
        $this->project(['name' => 'Draf', 'slug' => 'draf', 'status' => 'draft']);

        $this->get('/sitemap.xml')->assertOk()->assertSee('/portofolio/gudang-a', false)->assertDontSee('/portofolio/draf', false);
        $this->get('/robots.txt')->assertOk()->assertSee('Disallow: /admin')->assertSee('sitemap.xml');
    }
}
