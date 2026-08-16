import axios from 'axios';
import { type Movie } from '../types/movie';

export interface FetchMoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

interface ApiErrorResponse {
    status_code: number;
    status_message: string;
    success: boolean;
}

const myKey = import.meta.env.VITE_TMDB_TOKEN;

const tmdbClient = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${myKey}`,
    },
});

export default async function fetchMovies(
    newQuery: string,
    page: number = 1,
): Promise<FetchMoviesResponse> {
    if (!newQuery.trim()) {
        return {
            page: 1,
            results: [],
            total_pages: 0,
            total_results: 0,
        };
    }

    try {
        const { data } = await tmdbClient.get<FetchMoviesResponse>(
            '/search/movie',
            {
                params: { query: newQuery.trim(), page },
            },
        );

        return data;
    } catch (error) {
        if (axios.isAxiosError<ApiErrorResponse>(error)) {
            console.error(
                'Axios message:',
                error.response?.data.status_message,
            );
        } else {
            console.error('Unexpected error:', error);
        }
        throw error;
    }
}
