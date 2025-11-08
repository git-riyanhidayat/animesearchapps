import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import AnimeList from '../components/AnimeList';
import Loader from '../components/Loader';
import { fetchAnimeData } from '../services/api';

const Home: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [animeList, setAnimeList] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!searchQuery) return;

            setLoading(true);
            setError(null);

            try {
                const data = await fetchAnimeData(searchQuery);
                setAnimeList(data);
            } catch (err) {
                setError('Failed to fetch anime data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [searchQuery]);

    return (
        <div>
            <h1>Anime Search</h1>
            <SearchBar onSearch={setSearchQuery} />
            {loading && <Loader />}
            {error && <div>{error}</div>}
            <AnimeList animeList={animeList} />
        </div>
    );
};

export default Home;