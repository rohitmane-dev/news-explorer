/**
 * Single news article card with image, title, description,
 * source, published date, and read-more link.
 */
export default function NewsCard({ article, style }) {
    const {
        title,
        description,
        url,
        image,
        publishedAt,
        source,
    } = article;

    const formattedDate = publishedAt
        ? new Date(publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        })
        : "";

    return (
        <article className="news-card" style={style}>
            {/* Image */}
            <div className="news-card__image-wrap">
                {image ? (
                    <img
                        className="news-card__image"
                        src={image}
                        alt={title}
                        loading="lazy"
                    />
                ) : (
                    <div className="news-card__placeholder">📰</div>
                )}
            </div>

            {/* Body */}
            <div className="news-card__body">
                {source?.name && (
                    <span className="news-card__source">{source.name}</span>
                )}

                <h3 className="news-card__title">
                    <a href={url} target="_blank" rel="noopener noreferrer">
                        {title}
                    </a>
                </h3>

                {description && (
                    <p className="news-card__description">{description}</p>
                )}

                <div className="news-card__footer">
                    <span>{formattedDate}</span>
                    <a
                        className="news-card__read-more"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Read more →
                    </a>
                </div>
            </div>
        </article>
    );
}
