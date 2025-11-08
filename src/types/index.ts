export interface Anime {
    id: number;
    title: string;
    imageUrl: string;
    score: number;
    synopsis: string;
}

export interface ApiResponse<T> {
    data: T;
    pagination: {
        total: number;
        currentPage: number;
        lastPage: number;
        hasNextPage: boolean;
    };
}

export interface SearchParams {
    query: string;
    page: number;
    limit: number;
}