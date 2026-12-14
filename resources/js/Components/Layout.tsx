import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { SharedProps } from '../types';
import Button from './Button';
import DotK from './DotK';
import Icon from './Icon';

const nav = [
    ['/', 'Beranda'],
    ['/tentang', 'Tentang'],
    ['/portofolio', 'Portofolio'],
    ['/artikel', 'Artikel'],
];

function Navbar() {
    const { url } = usePage<SharedProps>();
    const [open, setOpen] = useState(false);
    useEffect(() => {
        if (!open) return undefined;
        const closeOnEscape = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [open]);

    const active = (href: string) => (href === '/' ? url === '/' : url === href) || url.startsWith(href + '/') || url.startsWith(href + '?');

    return (
        <header className="sticky top-0 z-40 h-0">
            <div className="px-2 pt-3 lg:px-4 lg:pt-6">
            <div className="container-wbk mx-auto flex h-14 glass !rounded-full max-w-[1200px] items-center justify-between !px-4 lg:!px-6">
                <Link href="/" className="flex shrink-0 items-center" aria-label="PT Wira Baja Konstruksi, beranda">
                    <img src="/images/logo-wbk-hd.png" alt="WB-K" width="120" height="36" className="h-8 w-auto" />
                </Link>

                <nav className="hidden items-center gap-6 lg:flex" aria-label="Menu utama">
                    {nav.map(([href, label]) => (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active(href) ? 'page' : undefined}
                            className={`relative text-small font-semibold transition-colors duration-200 hover:text-brand ${active(href) ? 'text-brand' : 'text-ink'}`}
                        >
                            {label}
                            {active(href) && <span aria-hidden="true" className="absolute inset-x-0 -bottom-1.5 h-0.5 rounded-full bg-accent" />}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Button variant="cta" href="/kontak" className="!hidden !h-10 !rounded-full !pl-5 !pr-1 text-small lg:!inline-flex">
                        Hubungi Kami
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-dark">
                            <Icon name="arrow" className="h-4 w-4" />
                        </span>
                    </Button>
                    <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-brand lg:hidden"
                        aria-label={open ? 'Tutup menu' : 'Buka menu'}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen(!open)}
                    >
                        <Icon name={open ? 'close' : 'menu'} />
                    </button>
                </div>
            </div>

            {open && (
                <nav id="mobile-menu" className="glass container-wbk mx-auto mt-2 max-w-[1200px] p-4 lg:hidden" aria-label="Menu seluler">
                    <ul className="flex flex-col">
                        {nav.map(([href, label]) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    aria-current={active(href) ? 'page' : undefined}
                                    className={`text-card relative flex items-center rounded-sm px-3 py-3 transition-colors duration-200 ${active(href) ? 'text-brand' : 'text-ink'}`}
                                >
                                    {active(href) && <span aria-hidden="true" className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-accent" />}
                                    {label}
                                </Link>
                            </li>
                        ))}
                        <li className="pt-2">
                            <Button variant="cta" href="/kontak" className="w-full !rounded-full !pl-6 !pr-1.5" onClick={() => setOpen(false)}>
                                Hubungi Kami
                                <span className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-dark">
                                    <Icon name="arrow" className="h-4 w-4" />
                                </span>
                            </Button>
                        </li>
                    </ul>
                </nav>
            )}
            </div>
        </header>
    );
}

function Footer() {
    const { site } = usePage<SharedProps>().props;
    const wa = site?.whatsapp ? site.whatsapp.replace(/\D/g, '') : null;

    return (
        <footer className="bg-brand-dark text-white">
            <div className="container-wbk grid gap-12 py-16 md:grid-cols-3">
                <div>
                    <div className="inline-block rounded-sm bg-white p-2">
                        <img src="/images/logo-wbk-hd.png" alt="WB-K" width="120" height="36" className="h-9 w-auto" loading="lazy" />
                    </div>
                    <p className="mt-4 text-small text-brand-light">
                        PT Wira Baja Konstruksi, kontraktor gedung dan sipil untuk bangunan industri, pabrik, dan pergudangan.
                    </p>
                </div>

                <div>
                    <h2 className="text-body font-semibold text-white">Menu</h2>
                    <ul className="mt-2 text-small">
                        {nav.map(([href, label]) => (
                            <li key={href}>
                                <Link href={href} className="block py-2 text-brand-light hover:text-white md:py-1.5">
                                    {label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/kontak" className="block py-2 text-brand-light hover:text-white md:py-1.5">
                                Kontak
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-body font-semibold text-white">Kontak</h2>
                    <ul className="mt-2 text-small text-brand-light">
                        {site?.alamat && (
                            <li className="flex gap-3 py-1.5">
                                <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0" />
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.alamat)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white"
                                >
                                    {site.alamat}
                                </a>
                            </li>
                        )}
                        {site?.telepon && (
                            <li className="flex items-center gap-3">
                                <Icon name="phone" className="h-5 w-5 shrink-0" />
                                <a href={`tel:${site.telepon.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-10 items-center md:min-h-8 hover:text-white">
                                    {site.telepon}
                                </a>
                            </li>
                        )}
                        {site?.email && (
                            <li className="flex items-center gap-3">
                                <Icon name="mail" className="h-5 w-5 shrink-0" />
                                <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center md:min-h-8 break-all hover:text-white">
                                    {site.email}
                                </a>
                            </li>
                        )}
                        {wa && (
                            <li>
                                <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="inline-block py-3 font-semibold text-white underline">
                                    Chat WhatsApp
                                </a>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
            <div className="container-wbk" aria-hidden="true">
                <div className="h-[clamp(90px,15vw,210px)] overflow-hidden [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]">
                    <DotK src="/images/logo-wbk-hd.png" cols={104} dark keepRed inline hostTag="footer" />
                </div>
            </div>
            <div className="container-wbk">
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 py-6 text-small text-brand-light">
                    <p>© {new Date().getFullYear()} PT Wira Baja Konstruksi. Seluruh hak dilindungi.</p>
                    <p>Cengkareng, Jakarta Barat</p>
                </div>
            </div>
        </footer>
    );
}

function ContactFab() {
    const { site } = usePage<SharedProps>().props;
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return undefined;
        const closeOnEscape = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        const closeOnOutside = (e: PointerEvent) => {
            if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
        };
        window.addEventListener('keydown', closeOnEscape);
        window.addEventListener('pointerdown', closeOnOutside);
        return () => {
            window.removeEventListener('keydown', closeOnEscape);
            window.removeEventListener('pointerdown', closeOnOutside);
        };
    }, [open]);

    const wa = site?.whatsapp ? site.whatsapp.replace(/\D/g, '') : null;
    const message = encodeURIComponent('Halo PT Wira Baja Konstruksi, saya ingin bertanya tentang jasa konstruksi.');
    const actions: { label: string; href: string; icon: 'chat'; external: boolean }[] = [];
    if (wa) actions.push({ label: 'WhatsApp', href: `https://wa.me/${wa}?text=${message}`, icon: 'chat', external: true });
    if (actions.length === 0) return null;

    return (
        <div ref={root} className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 lg:bottom-8 lg:right-8 lg:gap-3">
            <ul id="contact-fab-menu" className="flex flex-col items-end gap-3" inert={!open}>
                {actions.map((action, i) => {
                    const content = (
                        <>
                            <span className="rounded-full bg-white px-3 py-1.5 text-small lg:px-4 lg:py-2 font-semibold text-ink shadow-lift">{action.label}</span>
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-lift transition-colors duration-200 lg:h-12 lg:w-12 group-hover:bg-brand-dark">
                                <Icon name={action.icon} className="h-4 w-4 lg:h-5 lg:w-5" />
                            </span>
                        </>
                    );
                    const className = `group flex items-center gap-3 transition-all duration-200 ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`;
                    const style = { transitionDelay: open ? `${(actions.length - 1 - i) * 40}ms` : '0ms' };
                    return (
                        <li key={action.label}>
                            <a href={action.href} className={className} style={style} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                                {content}
                            </a>
                        </li>
                    );
                })}
            </ul>

            <button
                type="button"
                aria-label={open ? 'Tutup menu kontak' : 'Buka menu kontak'}
                aria-expanded={open}
                aria-controls="contact-fab-menu"
                onClick={() => setOpen(!open)}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full shadow-lift ring-2 lg:h-14 lg:w-14 ring-brand/15 transition-colors duration-200 ${open ? 'bg-brand text-white' : 'fab-pulse bg-white hover:bg-brand-light'}`}
            >
                {open ? (
                    <Icon name="close" className="h-5 w-5 lg:h-6 lg:w-6" />
                ) : (
                    <img src="/images/logo-wbk-k.png" alt="" width="32" height="32" className="h-6 w-6 object-contain lg:h-8 lg:w-8" />
                )}
            </button>
        </div>
    );
}

export default function Layout({ children }: { children?: ReactNode }) {
    return (
        <>
            <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-white focus:p-3">
                Lewati ke konten
            </a>
            <Navbar />
            <main id="konten">
                {children}
            </main>
            <Footer />
            <ContactFab />
        </>
    );
}
