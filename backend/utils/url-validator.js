const dns = require("node:dns").promises;
const net = require("node:net");

async function validateUrl(url) {
    let parsedUrl;

    try {
        parsedUrl = new URL(url);
    } catch {
        throw new Error("Invalid URL");
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Only HTTP and HTTPS URLs are allowed");
    }

    if (parsedUrl.username || parsedUrl.password) {
        throw new Error("URLs containing credentials are not allowed");
    }

    const hostname = parsedUrl.hostname.toLowerCase();

    if (
        hostname === "localhost" ||
        hostname.endsWith(".localhost") ||
        hostname.endsWith(".local") ||
        hostname.endsWith(".internal")
    ) {
        throw new Error("Private hostnames are not allowed");
    }

    const addresses = await dns.lookup(hostname, { all: true });

    if (!addresses.length) {
        throw new Error("Hostname could not be resolved");
    }

    for (const address of addresses) {
        const family = net.isIP(address.address);

        if (
            family === 4 && isPrivateIPv4(address.address) ||
            family === 6 && isPrivateIPv6(address.address)
        ) {
            throw new Error("Private network addresses are not allowed");
        }
    }

    return parsedUrl;
}

function isPrivateIPv4(ip) {
    const parts = ip.split(".").map(Number);

    return (
        parts[0] === 10 ||
        parts[0] === 127 ||
        parts[0] === 0 ||
        (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
        (parts[0] === 192 && parts[1] === 168) ||
        (parts[0] === 169 && parts[1] === 254) ||
        parts[0] >= 224
    );
}

function isPrivateIPv6(ip) {
    const normalized = ip.toLowerCase();

    return (
        normalized === "::" ||
        normalized === "::1" ||
        normalized.startsWith("fc") ||
        normalized.startsWith("fd") ||
        /^fe[89ab]/.test(normalized) ||
        normalized.startsWith("::ffff:")
    );
}

module.exports = { validateUrl };