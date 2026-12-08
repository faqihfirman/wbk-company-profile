import type { ProjectDetail } from '../../types';
import Button from '../../Components/Button';
import DetailHeader from '../../Components/DetailHeader';
import Layout from '../../Components/Layout';
import ProjectGallery from '../../Components/ProjectGallery';
import Seo from '../../Components/Seo';

export default function Show({ project }: { project: ProjectDetail }) {
    const facts = ([
        ['Jenis bangunan', project.type_label],
        ['Lokasi', project.location],
        ['Tahun', project.year],
        project.area_sqm && ['Luas bangunan', `${project.area_sqm} m²`],
        project.client && ['Klien', project.client],
    ] as (false | null | '' | [string, string | number | null])[]).filter((fact): fact is [string, string | number | null] => Boolean(fact));

    const [cover, ...gallery] = project.images;

    const meta = (
        <>
            <span className="rounded-sm border border-dashed border-accent px-2.5 py-0.5 text-caption font-semibold text-accent">{project.type_label}</span>
            {project.area_sqm && <span>{project.area_sqm} m²</span>}
            {project.client && <span>Klien: {project.client}</span>}
        </>
    );

    return (
        <Layout>
            <Seo title={project.name} description={(project.description ?? '').slice(0, 160)} image={project.cover} />

            <DetailHeader
                crumbs={[
                    ['Beranda', '/'],
                    ['Portofolio', '/portofolio'],
                    [project.name, null],
                ]}
                title={project.name}
                subtitle={`${project.location} · ${project.year}`}
                meta={meta}
                image={cover?.url}
                imageAlt={cover?.alt}
            />

            <div className="container-wbk pb-16 pt-8 lg:pb-24">
                <div className="mx-auto max-w-2xl">
                    <h2 className="text-h3">Tentang proyek</h2>
                    <div className="mt-3 space-y-4 text-muted">
                        {(project.description ?? '').split(/\n{2,}/).map((paragraph) => (
                            <p key={paragraph} className="whitespace-pre-line">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <h2 className="text-h3 mt-10">Informasi proyek</h2>
                    <dl className="mt-4 divide-y divide-dashed divide-brand-light border border-dashed border-brand-light">
                        {facts.map(([k, v]) => (
                            <div key={k} className="flex items-start justify-between gap-4 px-4 py-3 text-small transition-colors duration-200 hover:bg-soft">
                                <dt className="text-muted">{k}</dt>
                                <dd className="text-right font-semibold">{v}</dd>
                            </div>
                        ))}
                    </dl>

                    {gallery.length > 0 && (
                        <>
                            <h2 className="text-h3 mt-10">Galeri</h2>
                            <div className="mt-4">
                                <ProjectGallery images={gallery} />
                            </div>
                        </>
                    )}

                    <div className="mt-10">
                        <Button href="/kontak">Minta penawaran proyek serupa</Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
