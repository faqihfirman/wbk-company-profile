import { Link } from '@inertiajs/react';
import Icon from './Icon';

interface ContentCardProps {
    href: string;
    image?: string | null;
    imageAlt?: string;
    date?: string | null;
    badge?: string;
    title: string;
    summary?: string | null;
    footer?: string | null;
    className?: string;
    flat?: boolean;
}

/** Shared card for projects and articles: framed image, date and tag row, title, summary, footer with an arrow button. */
export default function ContentCard({ href, image, imageAlt = '', date, badge, title, summary, footer, className = '', flat = false }: ContentCardProps) {
    if (flat) {
        return (
            <Link href={href} className={`group flex h-full flex-col rounded-lg border border-brand-light p-3 transition-colors duration-300 hover:border-brand/50 ${className}`}>
                <div className="aspect-[16/10] overflow-hidden rounded-md bg-brand-light">
                    {image && <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[600ms] ease-wbk group-hover:scale-[1.04]" />}
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 text-caption text-muted">
                    {date && <span>{date}</span>}
                    {badge && <span className="font-semibold text-brand">{badge}</span>}
                </div>
                <h3 className="mt-2 line-clamp-2 min-h-[2.6em] text-card transition-colors duration-200 group-hover:text-brand">{title}</h3>
                {summary && <p className="mt-2 line-clamp-2 text-small text-muted">{summary}</p>}
                {footer && <p className="mt-auto pt-3 text-small font-semibold text-ink">{footer}</p>}
            </Link>
        );
    }

    return (
        <Link
            href={href}
            className={`group flex h-full flex-col rounded-lg border border-brand-light bg-white p-2 transition-all sm:p-3 duration-200 ease-wbk hover:-translate-y-1 hover:border-brand hover:shadow-lift ${className}`}
        >
            <div className="aspect-[4/3] overflow-hidden rounded-md bg-brand-light sm:aspect-[16/10]">
                {image && (
                    <img
                        src={image}
                        alt={imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[400ms] ease-wbk group-hover:scale-[1.04]"
                    />
                )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:mt-4">
                {date && (
                    <span className="flex items-center gap-1.5 text-caption text-muted">
                        <Icon name="calendar" className="hidden h-4 w-4 sm:block" />
                        {date}
                    </span>
                )}
                {badge && <span className="rounded-sm border border-dashed border-brand/40 px-1.5 py-0.5 text-caption font-semibold text-brand sm:px-2">{badge}</span>}
            </div>

            <h3 className="mt-2 line-clamp-2 text-body font-semibold leading-snug transition-colors duration-200 sm:mt-3 lg:text-card group-hover:text-brand">{title}</h3>
            {summary && <p className="mt-2 line-clamp-2 hidden text-small text-muted sm:block">{summary}</p>}

            <div className="mt-auto flex items-center justify-between gap-4 pt-2.5 sm:pt-4">
                <span className="line-clamp-1 text-caption font-semibold">{footer}</span>
                <span className="hidden h-8 w-8 shrink-0 items-center sm:inline-flex justify-center rounded-sm border border-brand-light text-ink transition-colors duration-200 ease-wbk group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon name="upright" className="h-3.5 w-3.5" />
                </span>
            </div>
        </Link>
    );
}
