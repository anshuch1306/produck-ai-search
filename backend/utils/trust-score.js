const HIGH_TRUST_DOMAINS = [
    "gov",
    "edu",
    "nature.com",
    "science.org",
    "arxiv.org",
    "acm.org",
    "ieee.org"
];

const MEDIUM_TRUST_DOMAINS = [
    "reuters.com",
    "bbc.com",
    "nytimes.com",
    "theguardian.com",
    "techcrunch.com",
    "wired.com"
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

        const isMediumTrust = MEDIUM_TRUST_DOMAINS.some(domain =>
            hostname === domain || hostname.endsWith("." + domain)
        );

        if (isMediumTrust) return 0.7;

        return 0.5;

    } catch {
        return 0;
    }
}

module.exports = { getTrustScore };