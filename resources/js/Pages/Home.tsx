import { Link } from '@inertiajs/react';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { ArticleCardData, BuildingTypeOption, CertificationData, ClientLogo, Service, SharedProps } from '../types';
import ArticleCard from '../Components/ArticleCard';
import Button from '../Components/Button';
import CertificationModal from '../Components/CertificationModal';
import CertificationStatus from '../Components/CertificationStatus';
import ClientCarousel from '../Components/ClientCarousel';
import DotK from '../Components/DotK';
import DashedFrame from '../Components/DashedFrame';
import Icon from '../Components/Icon';
import Layout from '../Components/Layout';
import Parallax from '../Components/Parallax';
import Reveal from '../Components/Reveal';
import SectionHeading from '../Components/SectionHeading';
import Seo from '../Components/Seo';
import ServicesShowcase from '../Components/ServicesShowcase';

interface HomeProps {
    articles: ArticleCardData[];
    clients: ClientLogo[];
    certifications: CertificationData[];
    certificationsTotal: number;
    services: Service[];
    buildingTypes: BuildingTypeOption[];
    site: SharedProps['site'];
}

export default function Home({ articles, clients, certifications, certificationsTotal, services, buildingTypes, site }: HomeProps) {
    const [openCertification, setOpenCertification] = useState<CertificationData | null>(null);
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'GeneralContractor',
        name: 'PT Wira Baja Konstruksi',
        url: '/',
        logo: '/images/logo-wbk-hd.png',
        email: site?.email,
        telephone: site?.telepon,
        address: site?.alamat && { '@type': 'PostalAddress', streetAddress: site.alamat, addressCountry: 'ID' },
    };

    return (
        <Layout>
            <Seo jsonLd={jsonLd} />

            {/* Hero */}
            <section className="p-2 lg:p-4">
                <div className="relative isolate flex min-h-[max(640px,calc(100svh-1rem))] items-stretch overflow-hidden rounded-[1.5rem] text-white lg:min-h-[max(640px,calc(100svh-2rem))] lg:rounded-[2rem]">
                    <Parallax className="absolute inset-0 -z-20">
                    <img
                        src="/images/hero-section-cp-1920.webp"
                        alt="Para pekerja dan pengawas meninjau pekerjaan struktur di lokasi proyek"
                        width="1920"
                        height="1280"
                        fetchPriority="high"
                        className="h-full w-full origin-bottom-left scale-110 object-cover object-bottom lg:scale-[1.5]"
                    />
                    </Parallax>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-dark/25 to-transparent to-30%" />
                    <div className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-t from-brand-dark/65 via-brand-dark/25 to-transparent" />
                    <div className="absolute inset-y-0 left-0 -z-10 w-3/5 bg-gradient-to-r from-brand-dark/30 to-transparent" />

                    <div className="container-wbk flex w-full flex-col justify-end pb-12 pt-32 lg:pb-16">
                        <div>
                        <p className="rise text-small font-semibold text-white/90" style={{ '--i': 0 } as CSSProperties}>PT Wira Baja Konstruksi</p>
                        <h1 className="rise text-hero mt-4 max-w-[600px] !text-white" style={{ '--i': 1 } as CSSProperties}>
                            Kontraktor Bangunan <em className="font-semibold">Industri dan Pergudangan</em>
                        </h1>
                        <p className="rise mt-5 max-w-md text-lead text-white/90" style={{ '--i': 2 } as CSSProperties}>
                            Dari survei lokasi hingga bangunan siap pakai.
                        </p>
                        <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--i': 3 } as CSSProperties}>
                            <Button variant="cta" href="/kontak">
                                Hubungi Kami
                                <Icon name="arrow" className="h-5 w-5" />
                            </Button>
                        </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layanan */}
            <section id="layanan" className="section scroll-mt-16">
                <div className="container-wbk">
                    <Reveal>
                        <SectionHeading title="Layanan Konstruksi Kami" intro="Layanan kami mencakup seluruh tahapan konstruksi, dari survei lokasi sampai pelaksanaan pembangunan." />
                    </Reveal>
                    <Reveal delay={120}>
                        <ServicesShowcase services={services} buildingTypes={buildingTypes} />
                    </Reveal>
                </div>
            </section>

            {/* Legalitas */}
            <section className="section !pt-0">
                <div className="container-wbk">
                    <DashedFrame>
                        <div className="grid lg:grid-cols-12">
                            <Reveal className="p-5 md:p-8 lg:col-span-5 lg:p-12">
                                <SectionHeading title="Legalitas dan Sertifikasi Perusahaan" intro="NIB dan SBU Konstruksi kami dapat diperiksa langsung sebelum Anda memulai kerja sama." />
                                <div className="mt-8 hidden md:block">
                                    <Button variant="secondary" href="/sertifikasi">
                                        {certificationsTotal > certifications.length ? `Lihat semua ${certificationsTotal} dokumen` : 'Lihat sertifikasi'}
                                    </Button>
                                </div>
                            </Reveal>
                            <div className="overflow-hidden border-t border-dashed border-brand-light lg:col-span-7 lg:border-l lg:border-t-0">
                                <ul className="-mb-px grid sm:grid-cols-2">
                                    {certifications.map((c, i) => (
                                        <Reveal as="li" key={c.id} delay={120 + i * 100} className="border-b border-dashed border-brand-light sm:odd:border-r">
                                            <button
                                                type="button"
                                                onClick={() => setOpenCertification(c)}
                                                className="group relative flex w-full items-center gap-3 overflow-hidden p-4 text-left transition-colors duration-300 hover:bg-soft focus-visible:bg-soft sm:h-full sm:flex-col sm:items-stretch sm:gap-0 sm:p-8"
                                            >
                                                <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-1/4 h-24 w-1/2 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                                                <div className="relative flex shrink-0 items-start justify-between gap-3 sm:w-full">
                                                    <Icon name="shield" className="h-6 w-6 text-brand sm:h-8 sm:w-8" />
                                                    <CertificationStatus status={c.status} label={c.status_label} className="hidden sm:inline-block" />
                                                </div>
                                                <div className="relative min-w-0 flex-1 sm:mt-6 sm:flex-none">
                                                    <p className="text-card text-ink">{c.name}</p>
                                                    {c.qualification && <p className="mt-0.5 text-small text-muted sm:mt-2">Kualifikasi {c.qualification}</p>}
                                                </div>
                                                <CertificationStatus status={c.status} label={c.status_label} className="relative shrink-0 sm:hidden" />
                                                <Icon name="arrow" className="relative h-4 w-4 shrink-0 text-brand sm:hidden" />
                                                <span className="relative mt-6 hidden items-center gap-1.5 text-small font-semibold text-brand sm:inline-flex">
                                                    Lihat dokumen <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 ease-wbk group-hover:translate-x-1" />
                                                </span>
                                            </button>
                                        </Reveal>
                                    ))}
                                </ul>
                            </div>

                            <Link href="/sertifikasi" className="group flex items-center justify-between gap-4 border-t border-dashed border-brand-light px-5 py-3 md:hidden">
                                <span className="font-semibold">{certificationsTotal > certifications.length ? `Lihat semua ${certificationsTotal} dokumen` : 'Lihat sertifikasi'}</span>
                                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm border border-brand-light text-brand transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                                    <Icon name="arrow" className="h-4 w-4" />
                                </span>
                            </Link>
                        </div>
                    </DashedFrame>
                </div>
            </section>

            {/* Klien */}
            {clients.length > 0 && (
                <section className="section !pb-0 !pt-0">
                    <div className="container-wbk">
                        <Reveal>
                            <SectionHeading title="Klien dan Mitra Kami" intro="Perusahaan yang telah mempercayakan proyek bangunannya kepada kami." />
                        </Reveal>
                        <Reveal variant="fade" delay={120} className="mt-10">
                            <ClientCarousel clients={clients} />
                        </Reveal>
                    </div>
                </section>
            )}

            {/* Artikel */}
            {articles.length > 0 && (
                <section className="section">
                    <div className="container-wbk">
                        <Reveal className="flex flex-wrap items-end justify-between gap-4">
                            <SectionHeading title="Artikel dan Berita Terbaru" intro="Informasi seputar konstruksi bangunan industri dan pergudangan." />
                            <Link href="/artikel" className="hidden min-h-11 items-center font-semibold text-brand hover:underline sm:inline-flex">
                                Semua artikel
                            </Link>
                        </Reveal>
                        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
                            <Reveal>
                                <ArticleCard article={articles[0]} />
                            </Reveal>
                            <ul className="flex flex-col divide-y divide-dashed divide-brand-light border-y border-dashed border-brand-light">
                                {articles.slice(1).map((a, i) => (
                                    <Reveal as="li" key={a.id} delay={120 + i * 90} className="flex-1">
                                        <Link href={`/artikel/${a.slug}`} className="group flex h-full flex-col justify-center py-4">
                                            <time dateTime={a.published_iso ?? undefined} className="text-small text-muted">
                                                {a.published_at}
                                            </time>
                                            <h3 className="mt-1 text-card group-hover:text-brand">{a.title}</h3>
                                            {a.excerpt && <p className="mt-1 line-clamp-1 text-small text-muted">{a.excerpt}</p>}
                                        </Link>
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                        <Button variant="secondary" href="/artikel" className="mt-6 w-full sm:hidden">
                            Semua artikel
                        </Button>
                    </div>
                </section>
            )}

            {/* CTA: tanpa kartu, menyatu dengan latar. Cahaya lembut dan titik-titik K sebagai hiasan; kontak ada di footer */}
            <section className="section relative isolate overflow-hidden bg-soft">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10"
                    style={{
                        backgroundImage:
                            'radial-gradient(45% 90% at 100% 0%, rgb(0 65 154 / 0.09), transparent 70%), radial-gradient(40% 80% at 0% 100%, rgb(229 32 19 / 0.07), transparent 70%)',
                    }}
                />
                <DotK className="opacity-35 md:opacity-100" />

                <Reveal className="container-wbk relative">
                    <h2 className="max-w-xl text-balance text-h2">Rencanakan proyek bangunan Anda bersama kami</h2>
                    <p className="mt-3 max-w-lg text-lead text-muted">Ceritakan rencana proyek Anda. Tim kami akan menghubungi untuk membahas kebutuhan dan penawaran.</p>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                        <Button variant="cta" href="/kontak" className="w-full sm:w-auto">
                            Minta Penawaran <Icon name="arrow" className="hidden h-5 w-5 sm:block" />
                        </Button>
                        <Button variant="secondary" href="/portofolio" className="w-full sm:w-auto">
                            Lihat Portofolio
                        </Button>
                    </div>
                </Reveal>
            </section>
            <CertificationModal certification={openCertification} onClose={() => setOpenCertification(null)} />
        </Layout>
    );
}
