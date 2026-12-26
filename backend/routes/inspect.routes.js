const express = require("express");
const cheerio = require("cheerio");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { contract, url, query } = req.body;

        if (contract !== "agent-search/1") {
            return res.status(400).json({
                error: "Unsupported or missing contract"
            });
        }

        if (!url || typeof url !== "string") {
            return res.status(400).json({
                error: "A valid URL is required"
            });
        }

        const parsedUrl = new URL(url);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                error: "Only HTTP and HTTPS URLs are supported"
            });
        }

        const response = await fetch(url, {
            signal: AbortSignal.timeout(15000),
            headers: {
                "User-Agent": "ProduckAISearch/1.0"
            }
        });

        if (!response.ok) {
            return res.status(502).json({
                error: `Website returned status ${response.status}`
            });
        }

        const html = await response.text();
        const $ = cheerio.load(html);

        $("script, style, nav, footer, header, noscript, iframe").remove();

        const outline = [];
        let sliceNumber = 1;

        $("h1, h2, h3, h4, p, article li, main li").each((index, element) => {

            if (text.length < 40) return;

            const tag = element.tagName.toLowerCase();

            outline.push({
                slice_id: `slice_${sliceNumber++}`,
                kind: tag.startsWith("h") ? "heading" : "paragraph",
                title: text.slice(0, 150),
                tokens: Math.ceil(text.split(/\s+/).length)
            });
        });

        return res.status(200).json({
            outline: outline.slice(0, 40),
            warnings: outline.length === 0
                ? ["No readable content sections found"]
                : []
        });

    } catch (error) {
        console.error("Inspect route error:", error);

        return res.status(500).json({
            error: "Unable to inspect webpage"
        });
    }
});

module.exports = router;
