// ============================================================
// CINEFEST - TYPE DEFINITIONS
// ============================================================
// Add your custom types here. These are shared across the app.

/** Language option for the language selection screen */
export interface Language {
  id: string;
  name: string;
  nativeName: string;
  color: string;
}

/** Movie data structure */
export interface Movie {
  id: string;
  title: string;
  rating: number;
  duration: string;
  genre: string;
  certification: string;
  language: string;
  posterUrl: string; // <-- ADD YOUR MOVIE POSTER IMAGE PATH HERE
  backdropUrl: string; // <-- ADD YOUR MOVIE BACKDROP IMAGE PATH HERE
  cast: CastMember[];
  synopsis: string;
}

/** Cast member for a movie */
export interface CastMember {
  id: string;
  name: string;
  imageUrl: string; // <-- ADD ACTOR PHOTO IMAGE PATH HERE
}

/** Theater/Cinema data */
export interface Theater {
  id: string;
  name: string;
  distance: string;
  rating: number;
  amenities: string[];
  showtimes: Showtime[];
}

/** Showtime for a movie at a theater */
export interface Showtime {
  id: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
  price: number;
}

/** Seat data for the seating chart */
export interface Seat {
  id: string;
  row: string;
  number: number;
  status: 'available' | 'booked' | 'selected';
  price: number;
}

/** Payment method options */
export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

/** Booking/Ticket data */
export interface Booking {
  id: string;
  userPhone: string;
  movieId: string;
  movieTitle: string;
  theaterName: string;
  date: string;
  time: string;
  seats: string[];
  totalAmount: number;
  paymentMethod: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

/** User data */
export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  createdAt: string;
}

/** Seat row data for the seating chart */
export interface SeatRow {
  row: string;
  seats: Seat[];
}
