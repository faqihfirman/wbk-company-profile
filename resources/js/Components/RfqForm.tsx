import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import type { SharedProps } from '../types';
import Button from './Button';
import DashedFrame from './DashedFrame';
import Icon from './Icon';

const types = [
    ['industri', 'Bangunan Industri'],
    ['pabrik', 'Pabrik'],
    ['pergudangan', 'Pergudangan'],
    ['lainnya', 'Lainnya'],
];

interface FieldProps {
    label: string;
    error?: string;
    required?: boolean;
    className?: string;
    children?: ReactNode;
}

function Field({ label, error, required, className = '', children }: FieldProps) {
    return (
        <label className={`block ${className}`}>
            <span className="mb-2.5 block text-small font-semibold text-ink">
                {label}
                {required && <span className="text-accent"> *</span>}
            </span>
            {children}
            {error && <span className="mt-1 block text-small text-accent">{error}</span>}
        </label>
    );
}

/** Request-for-quote form inside a dashed frame: hairline fields, one blue button. */
export default function RfqForm() {
    const success = usePage<SharedProps>().props.flash?.success;
    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        name: '', company: '', email: '', phone: '', building_type: '', location: '', message: '', website: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/kontak/rfq', { preserveScroll: true, onSuccess: () => reset() });
    };
    const bind = (k: keyof typeof data) => ({
        value: data[k],
        onChange: (e: { target: { value: string } }) => setData(k, e.target.value),
        className: 'input-wbk !h-12 !px-5 !text-body hover:border-brand/50',
        'aria-invalid': errors[k] ? ('true' as const) : undefined,
    });

    return (
        <DashedFrame className="flex flex-1 flex-col shadow-[0_24px_60px_-30px_rgb(0_65_154/0.35)]">
        <form onSubmit={submit} className="flex flex-1 flex-col gap-5 p-8 lg:px-12 lg:py-8" noValidate>
            <h2 className="text-title">Minta Penawaran</h2>

            {wasSuccessful && success && (
                <p role="status" className="flex items-start gap-2 rounded-sm bg-brand-light p-3 font-semibold text-brand">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0" />
                    {success}
                </p>
            )}

            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <Field label="Nama" error={errors.name} required>
                    <input {...bind('name')} autoComplete="name" required />
                </Field>
                <Field label="Perusahaan" error={errors.company}>
                    <input {...bind('company')} autoComplete="organization" />
                </Field>
                <Field label="Email" error={errors.email} required>
                    <input {...bind('email')} type="email" autoComplete="email" required />
                </Field>
                <Field label="Telepon" error={errors.phone} required>
                    <input {...bind('phone')} type="tel" autoComplete="tel" required />
                </Field>
                <Field label="Jenis bangunan" error={errors.building_type} required>
                    <select {...bind('building_type')} required>
                        <option value="">Pilih jenis</option>
                        {types.map(([v, l]) => (
                            <option key={v} value={v}>
                                {l}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field label="Lokasi proyek" error={errors.location}>
                    <input {...bind('location')} />
                </Field>
            </div>

            <Field label="Deskripsi singkat proyek" error={errors.message} required className="flex flex-1 flex-col">
                <textarea {...bind('message')} rows={4} required className="input-wbk min-h-24 flex-1 resize-none !h-auto !px-5 !py-4 !text-body hover:border-brand/50" />
            </Field>

            {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => setData('website', e.target.value)} />
                </label>
            </div>

            <Button type="submit" disabled={processing} className="w-full !px-10 sm:w-auto sm:self-start">
                {processing ? 'Mengirim…' : 'Kirim Permintaan'}
                {!processing && <Icon name="arrow" className="h-5 w-5" />}
            </Button>
        </form>
        </DashedFrame>
    );
}
