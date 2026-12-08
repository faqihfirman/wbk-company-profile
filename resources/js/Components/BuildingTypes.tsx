import { Link } from '@inertiajs/react';
import Icon from './Icon';

/**
 * Scope line under the services: which building types WBK works on. On phones it is one tappable row that opens the
 * portfolio; from tablet up each type is its own link to the filtered portfolio.
 */
export default function BuildingTypes({ types }: { types: { value: string; label: string }[] }) {
    return (
        <div className="border-t border-dashed border-brand-light">
            <Link href="/portofolio" className="group flex items-center justify-between gap-4 px-6 py-4 md:hidden">
                <span className="font-semibold">Bangunan yang kami kerjakan</span>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm border border-brand-light text-brand transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon name="arrow" className="h-4 w-4" />
                </span>
            </Link>

            <div className="hidden px-8 py-5 md:flex md:flex-wrap md:items-center md:gap-x-8 md:gap-y-3">
                <span className="font-semibold">Bangunan yang kami kerjakan:</span>
                {types.map((t) => (
                    <Link key={t.value} href={`/portofolio?jenis=${t.value}`} className="inline-flex min-h-11 items-center text-small font-semibold text-brand transition-colors duration-200 hover:text-accent">
                        <span className="border-b border-dashed border-brand/40 pb-0.5 transition-colors duration-200 hover:border-accent">{t.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
