import React from 'react';

interface AnimeCardProps {
    title: string;
    imageUrl: string;
    score: number;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ title, imageUrl, score }) => {
    return (
        <div className="anime-card">
            <img src={imageUrl} alt={title} className="anime-card__image" />
            <h3 className="anime-card__title">{title}</h3>
            <p className="anime-card__score">Score: {score}</p>
        </div>
    );
};

export default AnimeCard;