
import React, { useState } from 'react';
import { Link, useNavigate, useParams, Navigate } from 'react-router-dom';
import { movies } from '../data/movies.js';

function BookingForm() {

    const { movieId } = useParams();
    const navigate = useNavigate();

    const movie = movies.find(
        (item) => item.id === Number(movieId)
    );

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: ''
    });

    const [error, setError] = useState('');

    if (!movie) {
        return <Navigate to="/" replace />;
    }

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setError('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const name = formData.name.trim();
        const email = formData.email.trim();
        const mobile = formData.mobile.trim();

        if (!name || !email || !mobile) {
            setError('Please fill in all the fields.');
            return;
        }

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            setError('Enter a valid 10-digit Indian mobile number.');
            return;
        }

        const booking = {
            bookingId:
                'CB' +
                Date.now().toString().slice(-7) +
                Math.floor(100 + Math.random() * 900),

            movieId: movie.id,
            movieTitle: movie.title,
            poster: movie.poster,
            name,
            email,
            mobile,
            bookingDate: new Date().toLocaleString()
        };

        // Save booking so details remain available after refreshing
        sessionStorage.setItem(
            'lastBooking',
            JSON.stringify(booking)
        );

        navigate('/confirmation', {
            state: { booking }
        });
    };

    return (
        <main className="page-shell">

            <Link to={`/movie/${movie.id}`} className="back-link">
                ← Back to Movie
            </Link>

            <section className="booking-layout">

                <div className="booking-movie">
                    <img src={movie.poster} alt={movie.title} />

                    <div>
                        <span className="eyebrow">YOUR SELECTION</span>
                        <h2>{movie.title}</h2>
                        <p>{movie.year} • {movie.genre}</p>
                        <p>{movie.duration}</p>
                    </div>
                </div>

                <div className="form-card">

                    <span className="eyebrow">ALMOST THERE</span>
                    <h1>Complete Your Booking</h1>
                    <p className="form-description">
                        Enter your details to confirm your movie booking.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                minLength="2"
                                maxLength="60"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="mobile">Mobile Number</label>
                            <input
                                type="tel"
                                id="mobile"
                                name="mobile"
                                placeholder="10-digit mobile number"
                                value={formData.mobile}
                                onChange={handleChange}
                                maxLength="10"
                                pattern="[6-9][0-9]{9}"
                                inputMode="numeric"
                                autoComplete="tel"
                                title="Enter a valid 10-digit Indian mobile number"
                                required
                            />
                        </div>

                        {error && (
                            <p className="form-error">{error}</p>
                        )}

                        <button type="submit" className="primary-button submit-button">
                            Confirm Booking →
                        </button>

                    </form>

                </div>

            </section>

        </main>
    );
}

export default BookingForm;
