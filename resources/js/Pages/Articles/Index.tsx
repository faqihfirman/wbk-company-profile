import { router } from '@inertiajs/react';
import type { ArticleCardData, Paginated } from '../../types';
import ArticleCard from '../../Components/ArticleCard';
import MonthPicker from '../../Components/MonthPicker';
import Reveal from '../../Components/Reveal';
import Layout from '../../Components/Layout';
import PageHeader from '../../Components/PageHeader';
import Pagination from '../../Components/Pagination';
import Seo from '../../Components/Seo';

interface IndexProps {
    articles: Paginated<ArticleCardData>;
    month: string | null;
    months: string[];
}

export default function Index({ articles, month, months }: IndexProps) {
    const apply = (bulan: string | null) => router.get(bulan ? `/artikel?bulan=${bulan}` : '/artikel', {}, { preserveScroll: true, preserveState: true });

    return (
        <Layout>
            <Seo title="Artikel" description="Update proyek dan berita terbaru dari PT Wira Baja Konstruksi." />
            <PageHeader title="Artikel" intro="Update proyek dan berita dari kami.">
                {months.length > 0 && (
                    <div className="mt-6 max-w-[11rem] sm:mt-8">
                        <MonthPicker months={months} value={month} onChange={apply} label="Filter bulan terbit" />
                    </div>
                )}
            </PageHeader>
            <section className="section !pt-4 lg:!pt-8">
                <div className="container-wbk">
                    {articles.data.length === 0 ? (
                        <p className="text-lead text-muted">Belum ada artikel.</p>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                            {articles.data.map((a, i) => (
                                <Reveal key={a.id} delay={(i % 4) * 70}>
                                    <ArticleCard article={a} flat />
                                </Reveal>
                            ))}
                        </div>
                    )}
                    <Pagination links={articles.meta?.links ?? articles.links} />
                </div>
            </section>
        </Layout>
    );
}
