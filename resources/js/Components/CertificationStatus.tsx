const tones: Record<string, string> = {
    active: 'border-brand/40 text-brand',
    expiring: 'border-accent/50 text-accent-dark',
    expired: 'border-accent bg-accent text-white',
};

/** Status masa berlaku dokumen legal, memakai gaya badge garis putus-putus yang sama dengan ContentCard. */
interface CertificationStatusProps {
    status: string;
    label: string;
    className?: string;
}

export default function CertificationStatus({ status, label, className = '' }: CertificationStatusProps) {
    return <span className={`rounded-sm border border-dashed px-2 py-0.5 text-caption font-semibold ${tones[status] ?? tones.active} ${className}`}>{label}</span>;
}
