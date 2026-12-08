<?php

namespace App\Filament\Pages;

use App\Models\SiteSetting;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

/**
 * Key/value editor over the site_settings table.
 *
 * @property-read Schema $form
 */
class ManageSiteSettings extends Page
{
    /** Keys in site_settings; each doubles as the form field name. */
    public const KEYS = [
        'visi', 'misi', 'sejarah', 'alamat', 'email', 'telepon', 'whatsapp',
        'peta_embed_url', 'instagram', 'facebook', 'linkedin', 'youtube',
    ];

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCog6Tooth;

    protected static string|UnitEnum|null $navigationGroup = 'Pengaturan';

    protected static ?int $navigationSort = 1;

    protected static ?string $navigationLabel = 'Pengaturan Situs';

    protected static ?string $title = 'Pengaturan Situs';

    protected string $view = 'filament.pages.manage-site-settings';

    /** @var array<string, mixed> */
    public ?array $data = [];

    public static function canAccess(): bool
    {
        return auth()->user()?->isAdmin() ?? false;
    }

    public function mount(): void
    {
        $this->form->fill(
            SiteSetting::whereIn('key', self::KEYS)->pluck('value', 'key')->all()
        );
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->statePath('data')
            ->components([
                Section::make('Tentang perusahaan')->schema([
                    Textarea::make('sejarah')->label('Sejarah')->rows(5),
                    Textarea::make('visi')->label('Visi')->rows(3),
                    Textarea::make('misi')->label('Misi')->rows(5),
                ]),
                Section::make('Kontak')->columns(2)->schema([
                    Textarea::make('alamat')->label('Alamat kantor')->rows(2)->columnSpanFull(),
                    TextInput::make('email')->email(),
                    TextInput::make('telepon')->label('Telepon')->tel(),
                    TextInput::make('whatsapp')->label('WhatsApp')->tel()->helperText('Format internasional, mis. 62812xxxxxxx'),
                    TextInput::make('peta_embed_url')->label('URL embed peta')->url(),
                ]),
                Section::make('Media sosial')->columns(2)->schema([
                    TextInput::make('instagram')->url(),
                    TextInput::make('facebook')->url(),
                    TextInput::make('linkedin')->url(),
                    TextInput::make('youtube')->url(),
                ]),
            ]);
    }

    public function save(): void
    {
        $state = $this->form->getState();

        foreach (self::KEYS as $key) {
            SiteSetting::put($key, $state[$key] ?? null);
        }

        Notification::make()->title('Pengaturan disimpan')->success()->send();
    }

    protected function getFormActions(): array
    {
        return [Action::make('save')->label('Simpan')->submit('save')];
    }
}
