import { router } from '@inertiajs/react';
import type { BuildingTypeOption, Paginated, ProjectCardData } from '../../types';
import Icon from '../../Components/Icon';
import Layout from '../../Components/Layout';
import PageHeader from '../../Components/PageHeader';
import Pagination from '../../Components/Pagination';
import ProjectCard from '../../Components/ProjectCard';
import Reveal from '../../Components/Reveal';
import Seo from '../../Components/Seo';
import YearPicker from '../../Components/YearPicker';

interface IndexProps {
    projects: Paginated<ProjectCardData>;
    filter: string | null;
    types: BuildingTypeOption[];
    year: number | null;
    years: number[];
}

export default function Index({ projects, filter, types, year, years }: IndexProps) {
    /** Alamat daftar dengan jenis dan tahun yang dipilih, supaya dua filter saling mempertahankan. */
    const href = (jenis: string | null, tahun: number | null) => {
        const query = new URLSearchParams();
        if (jenis) query.set('jenis', jenis);
        if (tahun) query.set('tahun', String(tahun));
        const text = query.toString();

        return text ? `/portofolio?${text}` : '/portofolio';
    };
    const apply = (jenis: string | null, tahun: number | null) => router.get(href(jenis, tahun), {}, { preserveScroll: true, preserveState: true });

    return (
        <Layout>
            <Seo title="Portofolio" description="Daftar proyek bangunan industri, pabrik, dan pergudangan yang telah dikerjakan PT Wira Baja Konstruksi." />
            <PageHeader title="Portofolio" intro="Proyek yang telah kami kerjakan.">
                <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:max-w-lg">
                    <div className="relative">
                        <select
                            aria-label="Filter jenis bangunan"
                            value={filter ?? ''}
                            onChange={(event) => apply(event.target.value || null, year)}
                            className="input-wbk appearance-none pr-10 text-small font-semibold"
                        >
                            <option value="">Semua jenis</option>
                            {types.map((t) => (
                                <option key={t.value} value={t.value}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                        <Icon name="down" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    </div>
                    {years.length > 0 && <YearPicker years={years} value={year} onChange={(tahun) => apply(filter, tahun)} label="Filter tahun proyek" />}
                </div>
            </PageHeader>

            <section className="section !pt-4 lg:!pt-8">
                <div className="container-wbk">
                    {projects.data.length === 0 ? (
                        <p className="text-lead text-muted">Belum ada proyek untuk ditampilkan.</p>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                            {projects.data.map((p, i) => (
                                <Reveal key={p.id} delay={(i % 4) * 70}>
                                    <ProjectCard project={p} flat />
                                </Reveal>
                            ))}
                        </div>
                    )}
                    <Pagination links={projects.meta?.links ?? projects.links} />
                </div>
            </section>
        </Layout>
    );
}
