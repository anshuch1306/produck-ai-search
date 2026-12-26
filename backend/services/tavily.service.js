const TAVILY_API_URL = "https://api.tavily.com/search";
const { getTrustScore } = require("../utils/trust-score");
async function searchWithTavily(query) {
    const apiKey = process.env.TAVILY_API_KEY;

    if (!apiKey) {
        throw new Error("TAVILY_API_KEY is missing");
    }

    const response = await fetch(TAVILY_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            query,
            search_depth: "basic",
            topic: "general",
            max_results: 10,
            include_answer: false,
            include_raw_content: false
        })
    });

    if (!response.ok) {
        throw new Error(`Tavily API error: ${response.status}`);
    }

    const data = await response.json();

    return data.results || [];
}

module.exports = { searchWithTavily };