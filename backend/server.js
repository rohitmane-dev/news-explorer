/**
 * News Explorer — Backend Proxy Server
 *
 * Proxies requests to the GNews API so the API key is never
 * exposed to the browser.
 *
 * Endpoints:
 *   GET /api/top-headlines   → top headlines from GNews
 *   GET /api/search?q=<kw>  → search articles by keyword
 *   GET /api/health          → simple health check
 */

require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;
const GNEWS_BASE = "https://gnews.io/api/v4";

// --------------- Middleware ---------------
app.use(cors());
app.use(express.json());

// --------------- Helpers ---------------

/** Return the API key or throw. */
function getApiKey() {
  const key = process.env.GNEWS_API_KEY;
  if (!key) {
    const err = new Error("GNEWS_API_KEY is not configured on the server.");
    err.statusCode = 500;
    throw err;
  }
  return key;
}

/** Forward a request to GNews and return the data. */
async function fetchFromGNews(endpoint, params = {}) {
  const apiKey = getApiKey();
  const response = await axios.get(`${GNEWS_BASE}${endpoint}`, {
    params: { token: apiKey, lang: "en", max: 10, ...params },
    timeout: 10000,
  });
  return response.data;
}

// --------------- Routes ---------------

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Top headlines
app.get("/api/top-headlines", async (req, res) => {
  try {
    const data = await fetchFromGNews("/top-headlines", {
      category: req.query.category || "general",
    });
    res.json(data);
  } catch (err) {
    console.error("Error fetching top headlines:", err.message);
    res.status(err.statusCode || 502).json({
      error: true,
      message: err.message || "Failed to fetch top headlines.",
    });
  }
});

// Search articles
app.get("/api/search", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res
        .status(400)
        .json({ error: true, message: "Query parameter 'q' is required." });
    }
    const data = await fetchFromGNews("/search", { q });
    res.json(data);
  } catch (err) {
    console.error("Error searching articles:", err.message);
    res.status(err.statusCode || 502).json({
      error: true,
      message: err.message || "Failed to search articles.",
    });
  }
});

// --------------- Start ---------------
app.listen(PORT, () => {
  console.log(`✅ News Explorer backend running on port ${PORT}`);
});
