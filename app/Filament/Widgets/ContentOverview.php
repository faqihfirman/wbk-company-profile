<?php

namespace App\Filament\Widgets;

use App\Enums\PublishStatus;
use App\Enums\RfqStatus;
use App\Filament\Resources\Articles\ArticleResource;
use App\Filament\Resources\Certifications\CertificationResource;
use App\Filament\Resources\Clients\ClientResource;
use App\Filament\Resources\Projects\ProjectResource;
use App\Filament\Resources\RfqRequests\RfqRequestResource;
use App\Models\Article;
use App\Models\Certification;
use App\Models\Client;
use App\Models\Project;
use App\Models\RfqRequest;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class ContentOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    protected ?string $pollingInterval = null;

    protected int|array|null $columns = 3;

    /**
     * @return array<int, Stat>
     */
    protected function getStats(): array
    {
        $newRfq = RfqRequest::where('status', RfqStatus::Baru)->count();
        $contactedRfq = RfqRequest::where('status', RfqStatus::Dihubungi)->count();
        $rfqThisMonth = RfqRequest::where('created_at', '>=', now()->startOfMonth())->count();

        $certStatuses = Certification::all()->map->status();
        $expiringCerts = $certStatuses->filter(fn (string $status) => $status === 'expiring')->count();
        $expiredCerts = $certStatuses->filter(fn (string $status) => $status === 'expired')->count();

        return [
            Stat::make('RFQ Baru', $newRfq)
                ->description("{$rfqThisMonth} permintaan bulan ini")
                ->descriptionIcon('heroicon-m-inbox-arrow-down')
                ->color($newRfq > 0 ? 'danger' : 'gray')
                ->url(RfqRequestResource::getUrl()),
            Stat::make('RFQ Sedang Diproses', $contactedRfq)
                ->description('Sudah dihubungi, belum selesai')
                ->descriptionIcon('heroicon-m-phone')
                ->color($contactedRfq > 0 ? 'warning' : 'gray')
                ->url(RfqRequestResource::getUrl()),
            Stat::make('Sertifikasi', $certStatuses->count())
                ->description($expiredCerts > 0
                    ? "{$expiredCerts} kedaluwarsa, {$expiringCerts} segera berakhir"
                    : "{$expiringCerts} segera berakhir")
                ->descriptionIcon('heroicon-m-shield-check')
                ->color($expiredCerts > 0 ? 'danger' : ($expiringCerts > 0 ? 'warning' : 'success'))
                ->url(CertificationResource::getUrl()),
            Stat::make('Proyek Terbit', Project::where('status', PublishStatus::Published)->count())
                ->description(Project::where('status', PublishStatus::Draft)->count().' draf')
                ->descriptionIcon('heroicon-m-building-office-2')
                ->color('primary')
                ->url(ProjectResource::getUrl()),
            Stat::make('Artikel Terbit', Article::where('status', PublishStatus::Published)->count())
                ->description(Article::where('status', PublishStatus::Draft)->count().' draf')
                ->descriptionIcon('heroicon-m-newspaper')
                ->color('primary')
                ->url(ArticleResource::getUrl()),
            Stat::make('Klien & Mitra', Client::count())
                ->description('Tampil di halaman publik')
                ->descriptionIcon('heroicon-m-user-group')
                ->color('primary')
                ->url(ClientResource::getUrl()),
        ];
    }
}
