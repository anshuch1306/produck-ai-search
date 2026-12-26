function extractContent($) {
    const outline = [];
    let sliceNumber = 1;
    let currentTitle = "Main Content";
    let currentContent = [];

    function saveSection() {
        if (currentContent.length === 0) return;

        const text = currentContent.join("\n\n");

        // Split content into sentences
        const sentences = text.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [];

        let chunk = [];
        let wordCount = 0;

        function saveChunk() {
            if (chunk.length === 0) return;

            const content = chunk.join(" ").trim();

            outline.push({
                slice_id: `slice_${sliceNumber++}`,
                kind: "section",
                title: currentTitle,
                content,
                tokens: content.split(/\s+/).length
            });

            chunk = [];
            wordCount = 0;
        }

        for (const sentence of sentences) {
            const words = sentence.trim().split(/\s+/);

            if (wordCount + words.length > 500 && chunk.length > 0) {
                saveChunk();
            }

            chunk.push(sentence.trim());
            wordCount += words.length;
        }

        saveChunk();
        currentContent = [];
    }

    $("h1, h2, h3, h4, p, article li, main li").each((index, element) => {
        const content = $(element).text().replace(/\s+/g, " ").trim();

const tag = element.tagName.toLowerCase();

if (tag.startsWith("h")) {
    if (content.length < 2) return;

    saveSection();
    currentTitle = content.slice(0, 150);
    return;
}

if (content.length < 40) return;

        if (tag.startsWith("h")) {
            saveSection();
            currentTitle = content.slice(0, 150);
        } else {
            currentContent.push(content);
        }
    });

    saveSection();

    return outline;
}

module.exports = { extractContent };