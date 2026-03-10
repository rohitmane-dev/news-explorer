import { useState } from "react";

/**
 * Search bar with input and submit button.
 * Submitting an empty string reloads top headlines.
 */
export default function SearchBar({ onSearch, loading }) {
    const [value, setValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(value.trim());
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit} role="search">
            <input
                id="search-input"
                className="search-bar__input"
                type="text"
                placeholder="Search news — e.g. technology, sports, politics…"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                aria-label="Search news articles"
            />
            <button
                id="search-btn"
                className="search-bar__btn"
                type="submit"
                disabled={loading}
            >
                {loading ? "Searching…" : "Search"}
            </button>
        </form>
    );
}
