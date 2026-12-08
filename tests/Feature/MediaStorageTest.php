<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Filament\Resources\Clients\Pages\CreateClient;
use App\Models\Client;
use App\Models\User;
use App\Support\Media;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use Tests\TestCase;

class MediaStorageTest extends TestCase
{
    use RefreshDatabase;

    public function test_media_disk_defaults_to_public(): void
    {
        $this->assertSame('public', config('filesystems.media_disk'));
    }

    public function test_media_url_is_built_from_the_configured_disk(): void
    {
        config(['filesystems.media_disk' => 'r2']);
        Storage::fake('r2');

        $this->assertNull(Media::url(null));
        $this->assertStringContainsString('clients/logo.png', Media::url('clients/logo.png'));
    }

    public function test_client_logo_is_stored_on_the_configured_media_disk(): void
    {
        config(['filesystems.media_disk' => 'r2']);
        $r2 = Storage::fake('r2');
        $public = Storage::fake('public');

        $this->actingAs(User::factory()->create(['role' => UserRole::Admin]));

        Livewire::test(CreateClient::class)
            ->fillForm([
                'name' => 'PT Contoh',
                'type' => 'klien',
                'logo_path' => UploadedFile::fake()->image('logo.png', 200, 200),
            ])
            ->call('create')
            ->assertHasNoFormErrors();

        $path = Client::where('name', 'PT Contoh')->firstOrFail()->logo_path;

        $this->assertNotNull($path);
        $r2->assertExists($path);
        $public->assertMissing($path);
    }

    public function test_logo_upload_rejects_files_that_are_not_images(): void
    {
        Storage::fake('public');
        $this->actingAs(User::factory()->create(['role' => UserRole::Admin]));

        Livewire::test(CreateClient::class)
            ->fillForm([
                'name' => 'PT Contoh',
                'type' => 'klien',
                'logo_path' => UploadedFile::fake()->create('logo.pdf', 100, 'application/pdf'),
            ])
            ->call('create')
            ->assertHasFormErrors(['logo_path']);

        $this->assertDatabaseMissing('clients', ['name' => 'PT Contoh']);
    }
}
