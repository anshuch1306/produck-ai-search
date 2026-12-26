const express = require("express");
const { searchWithTavily } = require("../services/tavily.service");
const { getTrustScore } = require("../utils/trust-score");
const router = express.Router();


router.post("/", async (req, res) => {
    try {
        const { contract, query, role, freshness } = req.body;

        // Validate API contract
        if (contract !== "agent-search/1") {
            return res.status(400).json({
                error: "Unsupported or missing contract"
            });
        }

        // Validate search query
        if (
            !query ||
            typeof query !== "string" ||
            !query.trim()
        ) {
            return res.status(400).json({
                error: "A valid search query is required"
            });
        }

        // Get search results from Tavily
        const tavilyResults = await searchWithTavily(query.trim());

        // Convert Tavily results into our API format
        const results = tavilyResults
    .map((item) => ({
        url: item.url,
        title: item.title,
        date: item.published_date || null,
        trust: getTrustScore(item.url),

        why: item.content
            ? item.content.slice(0, 250)
            : "Relevant search result",
        score: item.score || 0
    }))
    .sort((a, b) => {
    const scoreA = (a.score * 0.7) + (a.trust * 0.3);
    const scoreB = (b.score * 0.7) + (b.trust * 0.3);

    return scoreB - scoreA;
})
    .map(({ score, ...item }) => item);

        return res.status(200).json({
            results
        });

    } catch (error) {
        console.error("Find route error:", error);

        return res.status(500).json({
            error: "Search service failed"
        });
    }
});

module.exports = router;