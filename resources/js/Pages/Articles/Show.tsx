import type { ArticleDetail } from '../../types';
import DetailHeader from '../../Components/DetailHeader';
import Layout from '../../Components/Layout';
import Seo from '../../Components/Seo';
import ShareRow from '../../Components/ShareRow';

export default function Show({ article }: { article: ArticleDetail }) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        datePublished: article.published_iso,
        image: article.cover,
        publisher: { '@type': 'Organization', name: 'PT Wira Baja Konstruksi' },
    };

    const meta = (
        <>
            <span className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-sm bg-brand text-caption font-semibold text-white" aria-hidden="true">
                    WBK
                </span>
                <span className="font-semibold text-ink">PT Wira Baja Konstruksi</span>
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.published_iso ?? undefined}>{article.published_at}</time>
            <span aria-hidden="true">·</span>
            <span>{article.read_minutes} menit baca</span>
        </>
    );

    return (
        <Layout>
            <Seo
                title={article.meta_title || article.title}
                description={article.meta_description || article.excerpt || undefined}
                image={article.cover}
                type="article"
                jsonLd={jsonLd}
            />

            <article>
                <DetailHeader
                    crumbs={[
                        ['Beranda', '/'],
                        ['Artikel', '/artikel'],
                        [article.title, null],
                    ]}
                    title={article.title}
                    meta={meta}
                    image={article.cover}
                />

                <div className="container-wbk pb-16 pt-8 lg:pb-24">
                    <div className="mx-auto max-w-2xl">
                        <div className="article-body" dangerouslySetInnerHTML={{ __html: article.body }} />

                        <div className="mt-10">
                            <ShareRow title={article.title} />
                        </div>
                    </div>
                </div>
            </article>
        </Layout>
    );
}
