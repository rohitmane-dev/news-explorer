import { useState, useEffect, useCallback } from "react";
import { fetchTopHeadlines, searchArticles } from "./api";
import SearchBar from "./components/SearchBar";
import NewsList from "./components/NewsList";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

export default function App() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState("");

    /** Load articles — either search results or top headlines */
    const loadArticles = useCallback(async (searchQuery = "") => {
        setLoading(true);
        setError(null);
        try {
            const data = searchQuery
                ? await searchArticles(searchQuery)
                : await fetchTopHeadlines();
            setArticles(data);
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                err.message ||
                "Something went wrong. Please try again.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load — fetch top headlines
    useEffect(() => {
        loadArticles();
    }, [loadArticles]);

    /** Handle search form submission */
    const handleSearch = (searchQuery) => {
        setQuery(searchQuery);
        loadArticles(searchQuery);
    };

    /** Retry last request */
    const handleRetry = () => loadArticles(query);

    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="header__logo">
                    <div className="header__icon">N</div>
                    <h1 className="header__title">News Explorer</h1>
                </div>
                <p className="header__subtitle">
                    Discover the latest headlines from around the world
                </p>
            </header>

            {/* Search */}
            <SearchBar onSearch={handleSearch} loading={loading} />

            {/* Content */}
            {loading && <Loader />}
            {!loading && error && (
                <ErrorMessage message={error} onRetry={handleRetry} />
            )}
            {!loading && !error && (
                <>
                    <h2 className="section-title">
                        {query ? `Results for "${query}"` : "Top Headlines"}
                    </h2>
                    <NewsList articles={articles} />
                </>
            )}
        </div>
    );
}
