<?php

namespace App\Filament\Widgets;

use App\Enums\RfqStatus;
use App\Models\RfqRequest;
use Filament\Widgets\ChartWidget;

class RfqStatusChart extends ChartWidget
{
    protected static ?int $sort = 3;

    protected ?string $heading = 'Status RFQ';

    protected ?string $maxHeight = '260px';

    /**
     * @return array<string, mixed>
     */
    protected function getData(): array
    {
        $counts = RfqRequest::query()->pluck('status')->countBy(fn (RfqStatus $status) => $status->value);

        return [
            'datasets' => [[
                'data' => collect(RfqStatus::cases())->map(fn (RfqStatus $status) => $counts->get($status->value, 0))->all(),
                'backgroundColor' => ['#E52013', '#F59E0B', '#16A34A'],
            ]],
            'labels' => collect(RfqStatus::cases())->map(fn (RfqStatus $status) => $status->getLabel())->all(),
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }

    /**
     * @return array<string, mixed>
     */
    protected function getOptions(): array
    {
        return [
            'scales' => ['x' => ['display' => false], 'y' => ['display' => false]],
            'plugins' => ['legend' => ['position' => 'bottom']],
        ];
    }
}
