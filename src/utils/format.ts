export const formatAnimeTitle = (title: string): string => {
    return title.trim().replace(/\s+/g, ' ');
};

export const formatAnimeScore = (score: number | null): string => {
    return score !== null ? score.toFixed(1) : 'N/A';
};