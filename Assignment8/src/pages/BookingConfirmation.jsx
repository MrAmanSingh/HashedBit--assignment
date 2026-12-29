
import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';

function BookingConfirmation() {

    const location = useLocation();

    let savedBooking = null;

    try {
        savedBooking = JSON.parse(
            sessionStorage.getItem('lastBooking') || 'null'
        );
    } catch {
        savedBooking = null;
    }

    const booking = location.state?.booking || savedBooking;

    if (!booking) {
        return <Navigate to="/" replace />;
    }

    return (
        <main className="page-shell confirmation-page">

            <section className="confirmation-card">

                <div className="success-icon">
                    ✓
                </div>

                <span className="eyebrow">BOOKING CONFIRMED</span>

                <h1>Your Seat is Booked!</h1>

                <p className="confirmation-message">
                    Thank you, {booking.name}. Your movie booking has
                    been successfully confirmed.
                </p>

                <div className="booking-id">
                    <span>YOUR BOOKING ID</span>
                    <strong>{booking.bookingId}</strong>
                </div>

                <div className="ticket-details">

                    <div className="ticket-movie">
                        <img
                            src={booking.poster}
                            alt={booking.movieTitle}
                        />

                        <div>
                            <span className="eyebrow">MOVIE</span>
                            <h2>{booking.movieTitle}</h2>
                            <p>Movie Ticket</p>
                        </div>
                    </div>

                    <div className="ticket-divider"></div>

                    <h3>Customer Details</h3>

                    <div className="detail-row">
                        <span>Name</span>
                        <strong>{booking.name}</strong>
                    </div>

                    <div className="detail-row">
                        <span>Email</span>
                        <strong>{booking.email}</strong>
                    </div>

                    <div className="detail-row">
                        <span>Mobile</span>
                        <strong>{booking.mobile}</strong>
                    </div>

                    <div className="detail-row">
                        <span>Booking Date</span>
                        <strong>{booking.bookingDate}</strong>
                    </div>

                </div>

                <p className="thank-you">
                    Enjoy your movie experience! 🍿
                </p>

                <div className="confirmation-actions">
                    <button
                        className="secondary-button"
                        onClick={() => window.print()}
                    >
                        Print Ticket
                    </button>

                    <Link to="/" className="primary-button">
                        Book Another Movie
                    </Link>
                </div>

            </section>

        </main>
    );
}

export default BookingConfirmation;
