function getFreshnessScore(date) {
    if (!date) return 0;

    const publishedDate = new Date(date);

    if (Number.isNaN(publishedDate.getTime())) {
        return 0;
    }

    const ageInDays = Math.max(
        0,
        (Date.now() - publishedDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (ageInDays <= 1) return 1.0;
    if (ageInDays <= 7) return 0.9;
    if (ageInDays <= 30) return 0.75;
    if (ageInDays <= 90) return 0.5;
    if (ageInDays <= 365) return 0.25;

    return 0.1;
}

module.exports = { getFreshnessScore };