
import React from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies.js';

function MovieList() {
    return (
        <main className="page-shell">

            <section className="hero">
                <span className="eyebrow">YOUR MOVIE EXPERIENCE STARTS HERE</span>
                <h1>Discover Your Next Movie</h1>
                <p>Book your favourite movie and enjoy the big screen.</p>
            </section>

            <div className="section-heading">
                <div>
                    <h2>Now Showing</h2>
                    <p>Explore our movie collection</p>
                </div>

                <span className="movie-count">
                    {movies.length} Movies
                </span>
            </div>

            <div className="movie-grid">

                {movies.map((movie) => (
                    <Link
                        to={`/movie/${movie.id}`}
                        className="movie-card"
                        key={movie.id}
                    >
                        <div className="poster-wrapper">
                            <img
                                src={movie.poster}
                                alt={movie.title}
                                loading="lazy"
                                onError={(event) => {
                                    event.currentTarget.src =
                                        'https://placehold.co/500x750/1e293b/ffffff?text=Poster+Unavailable';
                                }}
                            />

                            <span className="rating">
                                ★ {movie.rating}
                            </span>
                        </div>

                        <div className="movie-info">
                            <h3>{movie.title}</h3>
                            <p>{movie.year} • {movie.genre}</p>
                            <span className="view-details">
                                View Details →
                            </span>
                        </div>
                    </Link>
                ))}

            </div>
        </main>
    );
}

export default MovieList;
