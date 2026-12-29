
import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { movies } from '../data/movies.js';

function MovieDetails() {

    const { movieId } = useParams();

    const movie = movies.find(
        (item) => item.id === Number(movieId)
    );

    if (!movie) {
        return <Navigate to="/" replace />;
    }

    return (
        <main className="page-shell">

            <Link to="/" className="back-link">
                ← Back to Movies
            </Link>

            <section className="details-card">

                <div className="details-poster">
                    <img src={movie.poster} alt={movie.title} />
                </div>

                <div className="details-content">

                    <span className="eyebrow">MOVIE DETAILS</span>

                    <h1>{movie.title}</h1>

                    <div className="movie-meta">
                        <span>{movie.year}</span>
                        <span>{movie.genre}</span>
                        <span>{movie.duration}</span>
                    </div>

                    <div className="details-rating">
                        ★ {movie.rating} / 10
                    </div>

                    <h3>About the Movie</h3>

                    <p className="description">
                        {movie.description}
                    </p>

                    <div className="booking-note">
                        <span>🎬</span>
                        <div>
                            <strong>Ready for a movie experience?</strong>
                            <p>Book your seat and enjoy the show.</p>
                        </div>
                    </div>

                    <Link
                        to={`/book/${movie.id}`}
                        className="primary-button"
                    >
                        Book Seat →
                    </Link>

                </div>

            </section>

        </main>
    );
}

export default MovieDetails;
