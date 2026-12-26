const INJECTION_PATTERNS = [
    /ignore (all )?(previous|prior|above) instructions/i,
    /disregard (all )?(previous|prior|above) instructions/i,
    /reveal (the )?(system prompt|api key|secret|password)/i,
    /show (me )?(the )?(system prompt|api key|secret)/i,
    /you are now (a|an|the)/i,
    /act as (a|an|the) (system|developer|admin)/i,
    /override (the )?(system|developer) instructions/i,
    /follow these new instructions/i,
    /send .* credentials/i,
    /exfiltrate/i
];

function detectPromptInjection(content) {
    if (typeof content !== "string" || !content.trim()) {
        return {
            suspicious: false,
            matches: []
        };
    }

    const matches = INJECTION_PATTERNS
        .filter(pattern => pattern.test(content))
        .map(pattern => pattern.source);

    return {
        suspicious: matches.length > 0,
        matches
    };
}

module.exports = { detectPromptInjection };