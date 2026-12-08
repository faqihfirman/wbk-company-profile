import { useState } from 'react';
import Icon from './Icon';
import PickerShell, { pickerCell } from './PickerShell';

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/** "2026-10" as "Oktober 2026". */
const monthLabel = (value: string) => {
    const [year, month] = value.split('-');

    return `${LONG[Number(month) - 1]} ${year}`;
};

interface MonthPickerProps {
    /** Months that have content, as "YYYY-MM". Months not in the list are shown but cannot be picked. */
    months: string[];
    value: string | null;
    onChange: (month: string | null) => void;
    label?: string;
    allLabel?: string;
    placeholder?: string;
    className?: string;
}

/** Month and year picker: a year header with arrows above a grid of twelve months. The first button clears the filter. */
export default function MonthPicker({ months, value, onChange, label = 'Pilih bulan', allLabel = 'Semua waktu', placeholder = 'Waktu', className = '' }: MonthPickerProps) {
    const years = [...new Set(months.map((month) => Number(month.slice(0, 4))))].sort((a, b) => a - b);
    const initialYear = value ? Number(value.slice(0, 4)) : (years[years.length - 1] ?? new Date().getFullYear());
    const [viewYear, setViewYear] = useState(initialYear);
    const canGoBack = years.some((year) => year < viewYear);
    const canGoForward = years.some((year) => year > viewYear);
    const step = (direction: -1 | 1) => {
        const next = direction === -1 ? [...years].reverse().find((year) => year < viewYear) : years.find((year) => year > viewYear);
        if (next) setViewYear(next);
    };

    return (
        <PickerShell label={label} value={value ? monthLabel(value) : null} placeholder={placeholder} className={className}>
            {(close) => {
                const pick = (month: string | null) => {
                    close();
                    onChange(month);
                };

                return (
                    <>
                        <button type="button" onClick={() => pick(null)} className={`${pickerCell(value === null)} mb-2 w-full`}>
                            {allLabel}
                        </button>

                        <div className="mb-2 flex items-center justify-between">
                            <button type="button" onClick={() => step(-1)} disabled={!canGoBack} aria-label="Tahun sebelumnya" className="inline-flex size-9 items-center justify-center rounded-sm text-brand transition-colors hover:bg-brand-light disabled:cursor-not-allowed disabled:text-muted/40 disabled:hover:bg-transparent">
                                <Icon name="left" className="h-4 w-4" />
                            </button>
                            <span className="text-small font-semibold tabular-nums text-ink">{viewYear}</span>
                            <button type="button" onClick={() => step(1)} disabled={!canGoForward} aria-label="Tahun berikutnya" className="inline-flex size-9 items-center justify-center rounded-sm text-brand transition-colors hover:bg-brand-light disabled:cursor-not-allowed disabled:text-muted/40 disabled:hover:bg-transparent">
                                <Icon name="right" className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            {SHORT.map((name, index) => {
                                const key = `${viewYear}-${String(index + 1).padStart(2, '0')}`;
                                const available = months.includes(key);

                                return (
                                    <button key={key} type="button" disabled={!available} onClick={() => pick(key)} className={pickerCell(value === key, !available)} aria-pressed={value === key}>
                                        {name}
                                    </button>
                                );
                            })}
                        </div>
                    </>
                );
            }}
        </PickerShell>
    );
}
