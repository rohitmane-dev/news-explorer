import NewsCard from "./NewsCard";

/**
 * Renders the grid of news cards, or an empty state.
 */
export default function NewsList({ articles }) {
    if (!articles || articles.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state__icon">📭</div>
                <p className="empty-state__text">
                    No articles found. Try a different search term.
                </p>
            </div>
        );
    }

    return (
        <div className="news-grid">
            {articles.map((article, index) => (
                <NewsCard
                    key={article.url || index}
                    article={article}
                    style={{ animationDelay: `${index * 0.06}s` }}
                />
            ))}
        </div>
    );
}
