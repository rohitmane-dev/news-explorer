/**
 * API Service
 * All HTTP calls to the backend proxy go through here.
 */
import axios from "axios";

const api = axios.create({
    baseURL: "/api",
    timeout: 15000,
});

/**
 * Fetch top headlines.
 * @returns {Promise<Array>} Array of article objects
 */
export async function fetchTopHeadlines() {
    const { data } = await api.get("/top-headlines");
    return data.articles || [];
}

/**
 * Search articles by keyword.
 * @param {string} query — search keyword
 * @returns {Promise<Array>} Array of article objects
 */
export async function searchArticles(query) {
    const { data } = await api.get("/search", { params: { q: query } });
    return data.articles || [];
}
