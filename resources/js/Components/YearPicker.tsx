import PickerShell, { pickerCell } from './PickerShell';

interface YearPickerProps {
    years: number[];
    value: number | null;
    onChange: (year: number | null) => void;
    label?: string;
    allLabel?: string;
    placeholder?: string;
    className?: string;
}

/** Year picker: a grid of the years that actually have content. The first cell clears the filter. */
export default function YearPicker({ years, value, onChange, label = 'Pilih tahun', allLabel = 'Semua tahun', placeholder = 'Tahun', className = '' }: YearPickerProps) {
    return (
        <PickerShell label={label} value={value === null ? null : String(value)} placeholder={placeholder} className={className}>
            {(close) => {
                const pick = (year: number | null) => {
                    close();
                    onChange(year);
                };

                return (
                    <>
                        <button type="button" onClick={() => pick(null)} className={`${pickerCell(value === null)} mb-2 w-full`}>
                            {allLabel}
                        </button>
                        <div className="grid max-h-60 grid-cols-3 gap-2 overflow-y-auto">
                            {years.map((year) => (
                                <button key={year} type="button" onClick={() => pick(year)} className={pickerCell(value === year)} aria-pressed={value === year}>
                                    {year}
                                </button>
                            ))}
                        </div>
                    </>
                );
            }}
        </PickerShell>
    );
}
