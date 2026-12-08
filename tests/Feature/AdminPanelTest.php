<?php

namespace Tests\Feature;

use App\Enums\PublishStatus;
use App\Enums\UserRole;
use App\Filament\Resources\Articles\Pages\CreateArticle;
use App\Filament\Resources\RfqRequests\Pages\ListRfqRequests;
use App\Models\Article;
use App\Models\Project;
use App\Models\RfqRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class AdminPanelTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['role' => UserRole::Admin]);
    }

    private function editor(): User
    {
        return User::factory()->create(['role' => UserRole::Editor]);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
    }

    public function test_admin_can_open_every_resource(): void
    {
        $this->actingAs($this->admin());

        foreach (['articles', 'projects', 'clients', 'certifications', 'rfq-requests', 'users', 'manage-site-settings'] as $path) {
            $this->get("/admin/$path")->assertOk();
        }
    }

    public function test_editor_only_manages_articles_and_projects(): void
    {
        $this->actingAs($this->editor());

        $this->get('/admin/articles')->assertOk();
        $this->get('/admin/projects')->assertOk();

        foreach (['clients', 'certifications', 'rfq-requests', 'users', 'manage-site-settings'] as $path) {
            $this->get("/admin/$path")->assertForbidden();
        }
    }

    public function test_article_can_be_created_with_slug_from_title(): void
    {
        $this->actingAs($this->editor());

        Livewire::test(CreateArticle::class)
            ->fillForm([
                'title' => 'Update Proyek Gudang',
                'body' => '<p>Isi</p>',
                'status' => PublishStatus::Draft->value,
            ])
            ->assertFormSet(['slug' => 'update-proyek-gudang'])
            ->call('create')
            ->assertHasNoFormErrors();

        $this->assertDatabaseHas('articles', ['slug' => 'update-proyek-gudang']);
    }

    public function test_slug_is_locked_once_published(): void
    {
        $article = Article::create([
            'title' => 'A', 'slug' => 'a', 'body' => 'x',
            'status' => PublishStatus::Published, 'published_at' => now(),
        ]);

        $article->update(['slug' => 'changed', 'title' => 'B']);

        $this->assertSame('a', $article->fresh()->slug);
        $this->assertSame('B', $article->fresh()->title);
    }

    public function test_draft_slug_can_change(): void
    {
        $project = Project::create([
            'name' => 'P', 'slug' => 'p', 'building_type' => 'pabrik', 'location' => 'Bekasi',
            'year' => 2025, 'description' => 'd',
        ]);

        $project->update(['slug' => 'p2']);

        $this->assertSame('p2', $project->fresh()->slug);
    }

    public function test_published_scope_hides_drafts_and_future_articles(): void
    {
        $base = ['body' => 'x'];
        Article::create($base + ['title' => 'live', 'slug' => 'live', 'status' => 'published', 'published_at' => now()->subDay()]);
        Article::create($base + ['title' => 'future', 'slug' => 'future', 'status' => 'published', 'published_at' => now()->addDay()]);
        Article::create($base + ['title' => 'draft', 'slug' => 'draft', 'status' => 'draft']);

        $this->assertSame(['live'], Article::published()->pluck('slug')->all());
    }

    public function test_deleting_project_nulls_article_link_and_removes_images(): void
    {
        $project = Project::create([
            'name' => 'P', 'slug' => 'p', 'building_type' => 'pabrik', 'location' => 'x', 'year' => 2025, 'description' => 'd',
        ]);
        $project->images()->create(['path' => 'a.jpg']);
        $article = Article::create(['title' => 'T', 'slug' => 't', 'body' => 'x', 'project_id' => $project->id]);

        $project->forceDelete();

        $this->assertNull($article->fresh()->project_id);
        $this->assertDatabaseCount('project_images', 0);
    }

    public function test_rfq_defaults_to_baru_and_csv_export_works(): void
    {
        $this->actingAs($this->admin());
        $rfq = RfqRequest::create([
            'name' => '=cmd', 'email' => 'a@b.co', 'phone' => '08', 'building_type' => 'lainnya', 'message' => 'hi',
        ]);

        $this->assertSame('baru', $rfq->fresh()->status->value);

        Livewire::test(ListRfqRequests::class)
            ->assertCanSeeTableRecords([$rfq])
            ->callTableAction('export')
            ->assertFileDownloaded();
    }
}
