<?php

namespace App\Providers\Filament;

use App\Filament\Pages\Dashboard;
use App\Filament\Widgets\ContentOverview;
use App\Filament\Widgets\LatestRfqRequests;
use App\Filament\Widgets\RfqStatusChart;
use App\Filament\Widgets\RfqTrendChart;
use Filament\FontProviders\LocalFontProvider;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\Support\Colors\Color;
use Filament\View\PanelsRenderHook;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\HtmlString;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            ->login()
            ->brandName('PT Wira Baja Konstruksi')
            ->brandLogo(asset('images/logo-wbk-hd.png'))
            ->brandLogoHeight('2.25rem')
            ->favicon(asset('favicon.png'))
            ->font('Poppins', url: asset('css/poppins.css'), provider: LocalFontProvider::class)
            ->colors([
                'primary' => Color::hex('#00419A'), // Biru WBK
                'danger' => Color::hex('#E52013'), // Merah WBK
                'gray' => Color::Slate,
            ])
            ->renderHook(PanelsRenderHook::STYLES_AFTER, fn () => new HtmlString(<<<'HTML'
                <style>
                    .fi-simple-layout { background: linear-gradient(135deg, #F4F8FF, #E0E8F3); }
                    .fi-simple-main { background: rgb(255 255 255 / .8); border: 1px solid rgb(255 255 255 / .6); border-radius: 20px;
                        box-shadow: 0 14px 32px rgb(0 36 85 / .14); }
                    @supports (backdrop-filter: blur(1px)) {
                        .fi-simple-main { background: rgb(255 255 255 / .65); backdrop-filter: blur(16px) saturate(140%); }
                    }
                    .dark .fi-simple-layout { background: linear-gradient(135deg, #0F1B2E, #002455); }
                    .dark .fi-simple-main { background: rgb(15 27 46 / .85); border-color: rgb(255 255 255 / .08); box-shadow: 0 14px 32px rgb(0 0 0 / .4); }
                    @supports (backdrop-filter: blur(1px)) {
                        .dark .fi-simple-main { background: rgb(15 27 46 / .7); }
                    }
                    .fi-btn, .fi-input-wrp { border-radius: 8px; }
                </style>
                HTML))
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\Filament\Resources')
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\Filament\Pages')
            ->pages([
                Dashboard::class,
            ])
            ->discoverWidgets(in: app_path('Filament/Widgets'), for: 'App\Filament\Widgets')
            ->widgets([
                ContentOverview::class,
                RfqTrendChart::class,
                RfqStatusChart::class,
                LatestRfqRequests::class,
            ])
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                PreventRequestForgery::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                Authenticate::class,
            ]);
    }
}
