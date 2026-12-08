import { Link } from '@inertiajs/react';
import type { PaginatorLink } from '../types';

/** Renders Laravel paginator links; hidden when there is only one page. */
export default function Pagination({ links }: { links?: PaginatorLink[] }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="mt-12 flex flex-wrap justify-center gap-2" aria-label="Paginasi">
            {links.map((l, i) => {
                const label = l.label.replace('&laquo; Previous', '‹').replace('Next &raquo;', '›');
                const cls = `inline-flex h-10 min-w-10 items-center justify-center rounded-sm px-3 text-small font-semibold ${
                    l.active ? 'bg-brand text-white' : 'border border-brand-light text-brand hover:bg-brand-light'
                }`;
                return l.url ? (
                    <Link key={i} href={l.url} className={cls} preserveScroll aria-current={l.active ? 'page' : undefined}>
                        {label}
                    </Link>
                ) : (
                    <span key={i} className={`${cls} opacity-40`}>
                        {label}
                    </span>
                );
            })}
        </nav>
    );
}
