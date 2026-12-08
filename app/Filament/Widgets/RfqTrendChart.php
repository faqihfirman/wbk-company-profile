<?php

namespace App\Filament\Widgets;

use App\Models\RfqRequest;
use Filament\Widgets\ChartWidget;

class RfqTrendChart extends ChartWidget
{
    protected static ?int $sort = 2;

    protected ?string $heading = 'Permintaan RFQ, 6 Bulan Terakhir';

    protected ?string $maxHeight = '260px';

    protected int|string|array $columnSpan = ['default' => 'full', 'lg' => 2];

    /**
     * @return array<string, mixed>
     */
    protected function getData(): array
    {
        $months = collect(range(5, 0))->map(fn (int $ago) => now()->startOfMonth()->subMonths($ago));

        $counts = RfqRequest::where('created_at', '>=', $months->first())
            ->pluck('created_at')
            ->countBy(fn ($createdAt) => $createdAt->format('Y-m'));

        return [
            'datasets' => [[
                'label' => 'Permintaan',
                'data' => $months->map(fn ($month) => $counts->get($month->format('Y-m'), 0))->all(),
                'borderColor' => '#00419A',
                'backgroundColor' => 'rgb(0 65 154 / .12)',
                'fill' => true,
                'tension' => 0.3,
            ]],
            'labels' => $months->map(fn ($month) => $month->translatedFormat('M Y'))->all(),
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }

    /**
     * @return array<string, mixed>
     */
    protected function getOptions(): array
    {
        return [
            'plugins' => ['legend' => ['display' => false]],
            'scales' => ['y' => ['beginAtZero' => true, 'ticks' => ['precision' => 0]]],
        ];
    }
}
