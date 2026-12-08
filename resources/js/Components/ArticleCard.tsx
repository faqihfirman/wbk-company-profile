import type { ArticleCardData } from '../types';
import ContentCard from './ContentCard';

export default function ArticleCard({ article, flat = false }: { article: ArticleCardData; flat?: boolean }) {
    return (
        <ContentCard
            href={`/artikel/${article.slug}`}
            image={article.cover}
            date={article.published_at}
            badge="Artikel"
            title={article.title}
            summary={article.excerpt}
            footer={`${article.read_minutes} menit baca`}
            flat={flat}
        />
    );
}
