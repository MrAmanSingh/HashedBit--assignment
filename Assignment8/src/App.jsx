
import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';

import MovieList from './pages/MovieList.jsx';
import MovieDetails from './pages/MovieDetails.jsx';
import BookingForm from './pages/BookingForm.jsx';
import BookingConfirmation from './pages/BookingConfirmation.jsx';

function App() {
    return (
        <div className="app">

            <nav className="navbar">
                <Link to="/" className="brand">
                    <span className="brand-icon">C</span>
                    CineBook
                </Link>

                <Link to="/" className="nav-link">
                    Now Showing
                </Link>
            </nav>

            <Routes>
                <Route path="/" element={<MovieList />} />

                <Route
                    path="/movie/:movieId"
                    element={<MovieDetails />}
                />

                <Route
                    path="/book/:movieId"
                    element={<BookingForm />}
                />

                <Route
                    path="/confirmation"
                    element={<BookingConfirmation />}
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <footer className="footer">
                <p>© 2026 CineBook | HashedBit Internship Assignment 8</p>
            </footer>

        </div>
    );
}

export default App;
