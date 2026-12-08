import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import ScrollProgress from './ScrollProgress';

interface DetailHeaderProps {
    crumbs: [string, (string | null)?][];
    title: ReactNode;
    subtitle?: ReactNode;
    meta?: ReactNode;
    image?: string | null;
    imageAlt?: string;
}

/** Compact single-column opening for detail pages: breadcrumb, title, muted subheading, meta row and a hero image as wide as the text column. */
export default function DetailHeader({ crumbs, title, subtitle, meta = null, image, imageAlt = '' }: DetailHeaderProps) {
    return (
        <header className="container-wbk pt-28 lg:pt-32">
            <ScrollProgress />
            <nav aria-label="Breadcrumb" className="mx-auto flex max-w-2xl flex-wrap items-center gap-2 text-small text-muted">
                {crumbs.map(([label, href]) => (
                    <span key={label} className="flex items-center gap-2">
                        {href ? (
                            <Link href={href} className="hover:text-brand">
                                {label}
                            </Link>
                        ) : (
                            <span aria-current="page" className="line-clamp-1 max-w-[20ch] font-semibold text-ink sm:max-w-[40ch]">
                                {label}
                            </span>
                        )}
                        {href && <span aria-hidden="true">/</span>}
                    </span>
                ))}
            </nav>

            <div className="reveal-hero mx-auto mt-5 max-w-2xl">
                <h1 className="text-balance text-title">{title}</h1>
                {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
                {meta && <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-muted">{meta}</div>}
            </div>

            {image && <img src={image} alt={imageAlt} className="mx-auto mt-6 aspect-[16/9] w-full max-w-2xl rounded-lg border border-brand-light object-cover" />}
        </header>
    );
}
