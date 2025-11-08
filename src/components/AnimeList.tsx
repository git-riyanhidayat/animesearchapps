import React from 'react';
import AnimeCard from './AnimeCard';
import { Anime } from '../types';

interface AnimeListProps {
  animes: Anime[];
}

const AnimeList: React.FC<AnimeListProps> = ({ animes }) => {
  return (
    <div className="anime-list">
      {animes.length > 0 ? (
        animes.map(anime => <AnimeCard key={anime.id} anime={anime} />)
      ) : (
        <p>No anime found.</p>
      )}
    </div>
  );
};

export default AnimeList;