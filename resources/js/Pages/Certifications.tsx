import { useState } from 'react';
import type { CertificationData, Paginated } from '../types';
import CertificationModal from '../Components/CertificationModal';
import CertificationStatus from '../Components/CertificationStatus';
import Icon from '../Components/Icon';
import Layout from '../Components/Layout';
import Pagination from '../Components/Pagination';
import PageHeader from '../Components/PageHeader';
import Reveal from '../Components/Reveal';
import Seo from '../Components/Seo';

interface CertificationsProps {
    certifications: Paginated<CertificationData>;
    summary: { total: number; active: number };
}

/** Column template shared by the table header and every row, from tablet up. */
const columns = 'md:grid-cols-[2.25rem_minmax(0,1.6fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_7.5rem]';

export default function Certifications({ certifications: paginated, summary }: CertificationsProps) {
    const certifications = paginated.data;
    const [selected, setSelected] = useState<CertificationData | null>(null);

    return (
        <Layout>
            <Seo title="Sertifikasi" description="Legalitas PT Wira Baja Konstruksi: NIB dan SBU Konstruksi beserta tautan verifikasi." />
            <PageHeader title="Sertifikasi" intro="Legalitas perusahaan yang dapat Anda verifikasi." />

            <section className="section !pt-2 lg:!pt-4">
                <div className="container-wbk">
                    {certifications.length === 0 && <p className="text-lead text-muted">Data sertifikasi belum tersedia.</p>}
                    {certifications.length > 0 && (
                        <>
                            <p className="mb-4 text-small text-muted">
                                <span className="font-semibold text-ink">{summary.total} dokumen</span> terdaftar, {summary.active} berstatus aktif.
                            </p>
                            <div className="md:-mx-3">
                                <div className={`hidden items-center gap-x-6 border-b border-brand-light px-3 pb-2.5 text-caption font-semibold text-muted md:grid ${columns}`}>
                                    <span>#</span>
                                    <span>Dokumen</span>
                                    <span>Penerbit</span>
                                    <span>Masa berlaku</span>
                                    <span>Status</span>
                                </div>

                                <ul className="divide-y divide-brand-light border-b border-brand-light max-md:border-t">
                                    {certifications.map((c, i) => (
                                        <Reveal as="li" key={c.id} delay={i * 70} className="group transition-colors duration-200 md:hover:bg-soft/70">
                                            <button
                                                type="button"
                                                onClick={() => setSelected(c)}
                                                aria-label={`Lihat ${c.name}`}
                                                className={`grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-0 py-4 text-left md:gap-x-6 md:px-3 ${columns}`}
                                            >
                                                <span className="hidden text-caption font-semibold tabular-nums text-muted md:block">{String(i + 1).padStart(2, '0')}</span>

                                                <span className="min-w-0">
                                                    <span className="block text-body font-semibold text-ink">{c.name}</span>
                                                    <span className="mt-0.5 block text-small tabular-nums text-muted [overflow-wrap:anywhere]">{c.number}</span>
                                                </span>

                                                <span className="hidden min-w-0 md:block">
                                                    <span className="block text-small text-ink">{c.issuer ?? 'Kualifikasi ' + (c.qualification ?? '-')}</span>
                                                    {c.issuer && c.qualification && <span className="block text-caption text-muted">Kualifikasi {c.qualification}</span>}
                                                </span>

                                                <span className="hidden text-small text-ink md:block">{c.valid_until ?? 'Tanpa masa berlaku'}</span>

                                                <span className="flex items-center gap-2.5 md:justify-between">
                                                    <CertificationStatus status={c.status} label={c.status_label} />
                                                    <Icon name="arrow" className="h-4 w-4 text-muted transition-all duration-200 ease-wbk group-hover:translate-x-0.5 group-hover:text-brand" />
                                                </span>

                                                <span className="col-span-2 text-caption text-muted md:hidden">
                                                    {[c.qualification && `Kualifikasi ${c.qualification}`, c.issuer, c.valid_until ? `Berlaku s.d. ${c.valid_until}` : null].filter(Boolean).join(' · ')}
                                                </span>
                                            </button>

                                            {c.verification_url && (
                                                <div className="pb-3 md:px-3 md:pl-[4.5rem]">
                                                    <a href={c.verification_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-small font-semibold text-brand hover:text-accent">
                                                        <Icon name="external" className="h-4 w-4" /> Verifikasi di lembaga penerbit
                                                    </a>
                                                </div>
                                            )}
                                        </Reveal>
                                    ))}
                                </ul>
                            </div>
                            <Pagination links={paginated.meta?.links ?? paginated.links} />
                        </>
                    )}
                </div>
            </section>

            <CertificationModal certification={selected} onClose={() => setSelected(null)} />
        </Layout>
    );
}
