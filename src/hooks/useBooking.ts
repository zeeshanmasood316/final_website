// ============================================================
// BOOKING HOOK - CineFest
// ============================================================
// Manages the ticket booking flow state
// Tracks selected movie, theater, showtime, seats, and payment
// ---------------------------------------------------------------

import { useState, useCallback } from 'react';
import type { Movie, Theater, Showtime } from '@/types';

interface BookingState {
  // Selected movie
  movie: Movie | null;
  // Selected theater
  theater: Theater | null;
  // Selected showtime
  showtime: Showtime | null;
  // Selected seats (e.g., ["D4", "D5"])
  seats: string[];
  // Selected payment method
  paymentMethod: string;
  // Booking date
  date: string;
}

const initialState: BookingState = {
  movie: null,
  theater: null,
  showtime: null,
  seats: [],
  paymentMethod: '',
  date: new Date().toISOString().split('T')[0],
};

export function useBooking() {
  const [booking, setBooking] = useState<BookingState>(initialState);

  /** Set the selected movie */
  const setMovie = useCallback((movie: Movie) => {
    setBooking(prev => ({ ...prev, movie }));
  }, []);

  /** Set the selected theater */
  const setTheater = useCallback((theater: Theater) => {
    setBooking(prev => ({ ...prev, theater }));
  }, []);

  /** Set the selected showtime */
  const setShowtime = useCallback((showtime: Showtime) => {
    setBooking(prev => ({ ...prev, showtime }));
  }, []);

  /** Toggle a seat selection */
  const toggleSeat = useCallback((seatId: string) => {
    setBooking(prev => {
      const seats = prev.seats.includes(seatId)
        ? prev.seats.filter(s => s !== seatId)
        : [...prev.seats, seatId];
      return { ...prev, seats };
    });
  }, []);

  /** Set payment method */
  const setPaymentMethod = useCallback((method: string) => {
    setBooking(prev => ({ ...prev, paymentMethod: method }));
  }, []);

  /** Calculate total price */
  const getTotalPrice = useCallback(() => {
    if (!booking.showtime) return 0;
    return booking.seats.length * booking.showtime.price;
  }, [booking.seats, booking.showtime]);

  /** Reset the entire booking */
  const resetBooking = useCallback(() => {
    setBooking(initialState);
  }, []);

  return {
    booking,
    setMovie,
    setTheater,
    setShowtime,
    toggleSeat,
    setPaymentMethod,
    getTotalPrice,
    resetBooking,
  };
}
