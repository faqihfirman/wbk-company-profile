import { Link } from '@inertiajs/react';
import type { PartnerClient } from '../types';
import DashedFrame from '../Components/DashedFrame';
import Layout from '../Components/Layout';
import PageHeader from '../Components/PageHeader';
import SectionHeading from '../Components/SectionHeading';
import Seo from '../Components/Seo';

function Group({ title, items }: { title: string; items: PartnerClient[] }) {
    if (items.length === 0) return null;
    return (
        <section className="section !pt-0">
            <div className="container-wbk">
                <SectionHeading title={title} />
                <DashedFrame className="mt-8">
                    <div className="overflow-hidden">
                        <ul className="-mb-px -mr-px grid sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((c) => (
                                <li key={c.id} className="group relative overflow-hidden border-b border-r border-dashed border-brand-light p-8 transition-colors duration-300 hover:bg-soft">
                                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-1/4 h-24 w-1/2 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                                    <div className="relative">
                                        {c.logo && <img src={c.logo} alt={c.name} loading="lazy" className="mb-5 h-12 w-auto object-contain opacity-55 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0" />}
                                        <h3 className="text-h3">{c.name}</h3>
                                        {c.projects.length > 0 && (
                                            <ul className="mt-3 space-y-1 text-small">
                                                {c.projects.map((p) => (
                                                    <li key={p.slug}>
                                                        <Link href={`/portofolio/${p.slug}`} className="text-brand transition-colors duration-200 hover:text-accent">
                                                            {p.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </DashedFrame>
            </div>
        </section>
    );
}

export default function Partners({ clients, partners }: { clients: PartnerClient[]; partners: PartnerClient[] }) {
    const empty = clients.length === 0 && partners.length === 0;
    return (
        <Layout>
            <Seo title="Mitra & Klien" description="Klien dan mitra yang bekerja sama dengan PT Wira Baja Konstruksi." />
            <PageHeader title="Mitra & Klien" intro="Pihak yang telah mempercayakan proyek dan bekerja sama dengan kami." />
            <div className="pt-12 lg:pt-16" />
            {empty && (
                <div className="container-wbk pb-16">
                    <p className="text-lead text-muted">Belum ada data untuk ditampilkan.</p>
                </div>
            )}
            <Group title="Klien" items={clients} />
            <Group title="Mitra" items={partners} />
        </Layout>
    );
}
