import { usePage } from '@inertiajs/react';
import type { SharedProps } from '../types';
import DotK from '../Components/DotK';
import GlowBackdrop from '../Components/GlowBackdrop';
import Icon from '../Components/Icon';
import Layout from '../Components/Layout';
import RfqForm from '../Components/RfqForm';
import Seo from '../Components/Seo';

export default function Contact() {
    const { site } = usePage<SharedProps>().props;
    const wa = site?.whatsapp ? site.whatsapp.replace(/\D/g, '') : null;
    const mapOk = site?.peta_embed_url?.startsWith('https://');

    return (
        <Layout>
            <Seo title="Kontak" description="Hubungi PT Wira Baja Konstruksi atau kirim permintaan penawaran proyek Anda." />

            <section className="relative flex min-h-svh items-center overflow-hidden bg-white pb-8 pt-28 lg:pb-6 lg:pt-24">
                <GlowBackdrop />
                <DotK className="hidden lg:block" />
                <div className="container-wbk relative grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-16">
                    <div className="flex flex-col justify-center lg:col-span-5">
                        <h1 className="text-h1 reveal-hero">Kontak</h1>
                        <p className="reveal-hero mt-4 max-w-md text-balance text-lead text-muted" style={{ animationDelay: '120ms' }}>
                            Ceritakan rencana proyek Anda. Tim kami akan menghubungi untuk membahas kebutuhan dan penawaran.
                        </p>
                        <ul className="reveal-hero mt-10 divide-y divide-dashed divide-brand-light border-y border-dashed border-brand-light" style={{ animationDelay: '240ms' }}>
                            {site?.alamat && (
                                <li className="flex gap-4 py-5">
                                    <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.alamat)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="transition-colors duration-200 hover:text-brand"
                                    >
                                        {site.alamat}
                                    </a>
                                </li>
                            )}
                            {site?.telepon && (
                                <li className="flex gap-4 py-5">
                                    <Icon name="phone" className="h-5 w-5 shrink-0 text-brand" />
                                    <a href={`tel:${site.telepon.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-brand">
                                        {site.telepon}
                                    </a>
                                </li>
                            )}
                            {site?.email && (
                                <li className="flex gap-4 py-5">
                                    <Icon name="mail" className="h-5 w-5 shrink-0 text-brand" />
                                    <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all transition-colors duration-200 hover:text-brand">
                                        {site.email}
                                    </a>
                                </li>
                            )}
                            {wa && (
                                <li className="py-5">
                                    <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand transition-colors duration-200 hover:text-accent">
                                        Chat via WhatsApp
                                        <Icon name="arrow" className="h-4 w-4" />
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                    <div className="flex lg:col-span-7">
                        <RfqForm />
                    </div>
                </div>
            </section>

            {mapOk && (
                <section className="section !pb-0">
                    <div className="container-wbk">
                        <iframe
                            src={site.peta_embed_url ?? undefined}
                            title="Peta lokasi kantor"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="h-[360px] w-full rounded-md border border-brand-light"
                        />
                    </div>
                </section>
            )}
        </Layout>
    );
}
