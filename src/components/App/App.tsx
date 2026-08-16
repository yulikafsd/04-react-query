/* Libs */
import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useQuery, keepPreviousData } from '@tanstack/react-query';

/* Components */
import SearchBar from '../SearchBar/SearchBar';
import Loader from '../Loader/Loader';
import MovieGrid from '../MovieGrid/MovieGrid';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';
import Pagination from '../Pagination/Pagination';

/* Types and services */
import { type Movie } from '../../types/movie';
import fetchMovies from '../../services/movieService';

/* Styles */
import styles from './App.module.css';

function App() {
    const [query, setQuery] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

    const handleSearch = (newQuery: string) => {
        if (newQuery.trim() === '') {
            toast.error('Please enter a search query.');
            return;
        }
        setQuery(newQuery);
        setCurrentPage(1);
    };

    const { data, isLoading, isFetching, isError } = useQuery({
        queryKey: ['movies', query, currentPage],
        queryFn: () => fetchMovies(query, currentPage),
        enabled: query.trim() !== '',
        placeholderData: keepPreviousData,
    });

    useEffect(() => {
        if (
            !isFetching &&
            data &&
            data.total_results === 0 &&
            query.trim() !== ''
        ) {
            toast.error('No movies found for your request.', {
                id: 'no-movies',
            });
        }
    }, [data, query, isFetching]);

    const openModal = (movie: Movie) => setSelectedMovie(movie);
    const closeModal = () => setSelectedMovie(null);

    const movies: Movie[] = data?.results || [];
    const totalPages: number = data?.total_pages || 0;
    const hasPages = totalPages > 1;

    return (
        <div className={styles.app}>
            <Toaster position="top-center" />
            <SearchBar onSubmit={handleSearch} />
            {isLoading && <Loader />}
            {isError && <ErrorMessage />}
            {hasPages && (
                <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    onPageChange={(page: number) => setCurrentPage(page)}
                />
            )}
            {movies.length > 0 && (
                <MovieGrid onSelect={openModal} movies={movies} />
            )}
            {selectedMovie && (
                <MovieModal onClose={closeModal} movie={selectedMovie} />
            )}
        </div>
    );
}

export default App;
