const HIGH_TRUST_DOMAINS = [
    "nature.com",
    "science.org",
    "arxiv.org",
    "acm.org",
    "ieee.org",
    "nih.gov",
    "nasa.gov",
    "who.int",
    "gov.in",
    "edu.in"
];

const MEDIUM_TRUST_DOMAINS = [
    "reuters.com",
    "bbc.com",
    "nytimes.com",
    "theguardian.com",
    "techcrunch.com",
    "wired.com",
    "apnews.com",
    "bloomberg.com"
];

function getTrustScore(url) {
    try {
        const hostname = new URL(url).hostname
            .toLowerCase()
            .replace(/^www\./, "");

        const isHighTrust = HIGH_TRUST_DOMAINS.some(domain =>
            hostname === domain || hostname.endsWith("." + domain)
        );

        if (isHighTrust) return 0.9;

        const isGovernment = /\.(gov|gov\.[a-z]{2}|gouv\.[a-z]{2})$/.test(hostname);

        if (isGovernment) return 0.9;

        const isEducational = /\.(edu|edu\.[a-z]{2})$/.test(hostname);

        if (isEducational) return 0.85;

        const isMediumTrust = MEDIUM_TRUST_DOMAINS.some(domain =>
            hostname === domain || hostname.endsWith("." + domain)
        );

        if (isMediumTrust) return 0.7;

        return 0.4;

    } catch {
        return 0;
    }
}

module.exports = { getTrustScore };