// ============================================================
// APP DATA - CineFest
// ============================================================
// This file contains all the demo data for movies, theaters, etc.
// TO ADD YOUR OWN MOVIES: Edit the movies array below
// TO ADD YOUR OWN THEATERS: Edit the theaters array below
// IMAGE PATHS: Place your images in the public/images/ folder
//              and reference them as "/images/your-image.jpg"
// ---------------------------------------------------------------

import type { Language, Movie, Theater, PaymentMethod } from '@/types';

// ============================================================
// LANGUAGE OPTIONS
// ============================================================
export const languages: Language[] = [
  { id: 'tamil', name: 'Tamil', nativeName: 'தமிழ்', color: '#DC2626' },
  { id: 'telugu', name: 'Telugu', nativeName: 'తెలుగు', color: '#EA580C' },
  { id: 'kannada', name: 'Kannada', nativeName: 'ಕನ್ನಡ', color: '#D97706' },
  { id: 'malayalam', name: 'Malayalam', nativeName: 'മലയാളം', color: '#059669' },
];

// ============================================================
// MOVIES DATA
// ============================================================
// ADD YOUR MOVIES: Copy a movie object and modify the values
// ADD POSTERS: Place images in public/images/ folder
export const movies: Movie[] = [
  {
    id: 'm1',
    title: 'Kalki 2898 AD',
    rating: 9.2,
    duration: '2h 50m',
    genre: 'Sci-Fi / Action',
    certification: 'U/A',
    language: 'Telugu',
    // <-- REPLACE WITH YOUR MOVIE POSTER IMAGE
    posterUrl: '/images/kalki-poster.jpg',
    // <-- REPLACE WITH YOUR MOVIE BACKDROP IMAGE
    backdropUrl: '/images/kalki-backdrop.jpg',
    cast: [
      { id: 'c1', name: 'Prabhas', imageUrl: '/images/cast-prabhas.jpg' },
      { id: 'c2', name: 'Amitabh', imageUrl: '/images/cast-amitabh.jpg' },
      { id: 'c3', name: 'Deepika', imageUrl: '/images/cast-deepika.jpg' },
    ],
    synopsis: 'A sci-fi epic set in a post-apocalyptic future where a warrior rises to save humanity.',
  },
  {
    id: 'm2',
    title: 'Leo',
    rating: 8.9,
    duration: '2h 44m',
    genre: 'Action / Thriller',
    certification: 'U/A',
    language: 'Tamil',
    posterUrl: '/images/leo-poster.jpg',
    backdropUrl: '/images/leo-backdrop.jpg',
    cast: [
      { id: 'c4', name: 'Vijay', imageUrl: '/images/cast-vijay.jpg' },
      { id: 'c5', name: 'Trisha', imageUrl: '/images/cast-trisha.jpg' },
    ],
    synopsis: 'A cafe owner in Kashmir gets entangled in a dangerous world of killers and gangsters.',
  },
  {
    id: 'm3',
    title: 'Pushpa 2',
    rating: 9.0,
    duration: '3h 15m',
    genre: 'Action / Drama',
    certification: 'U/A',
    language: 'Telugu',
    posterUrl: '/images/pushpa-poster.jpg',
    backdropUrl: '/images/pushpa-backdrop.jpg',
    cast: [
      { id: 'c6', name: 'Allu Arjun', imageUrl: '/images/cast-allu.jpg' },
      { id: 'c7', name: 'Rashmika', imageUrl: '/images/cast-rashmika.jpg' },
    ],
    synopsis: 'Pushpa Raj rises through the ranks of the red sandalwood smuggling syndicate.',
  },
  {
    id: 'm4',
    title: 'Jawan',
    rating: 8.5,
    duration: '2h 49m',
    genre: 'Action / Thriller',
    certification: 'U/A',
    language: 'Hindi',
    posterUrl: '/images/jawan-poster.jpg',
    backdropUrl: '/images/jawan-backdrop.jpg',
    cast: [
      { id: 'c8', name: 'SRK', imageUrl: '/images/cast-srk.jpg' },
      { id: 'c9', name: 'Nayanthara', imageUrl: '/images/cast-nayan.jpg' },
    ],
    synopsis: 'A man sets out to rectify the wrongs in society with the help of a group of women.',
  },
  {
    id: 'm5',
    title: 'Salaar',
    rating: 8.7,
    duration: '2h 55m',
    genre: 'Action / Drama',
    certification: 'U/A',
    language: 'Telugu',
    posterUrl: '/images/salaar-poster.jpg',
    backdropUrl: '/images/salaar-backdrop.jpg',
    cast: [
      { id: 'c10', name: 'Prabhas', imageUrl: '/images/cast-prabhas.jpg' },
      { id: 'c11', name: 'Shruti', imageUrl: '/images/cast-shruti.jpg' },
    ],
    synopsis: 'Two friends turn enemies in a ruthless world of crime and power.',
  },
];

// ============================================================
// THEATERS DATA
// ============================================================
// ADD YOUR THEATERS: Copy a theater object and modify the values
export const theaters: Theater[] = [
  {
    id: 't1',
    name: 'PVR Cinemas: Forum Mall',
    distance: '2.5 km',
    rating: 4.5,
    amenities: ['parking', 'food'],
    showtimes: [
      { id: 'st1', time: '09:30 AM', period: 'morning', price: 150 },
      { id: 'st2', time: '11:00 AM', period: 'morning', price: 150 },
      { id: 'st3', time: '01:15 PM', period: 'afternoon', price: 200 },
      { id: 'st4', time: '03:45 PM', period: 'afternoon', price: 200 },
      { id: 'st5', time: '06:30 PM', period: 'evening', price: 250 },
      { id: 'st6', time: '07:15 PM', period: 'evening', price: 250 },
      { id: 'st7', time: '10:00 PM', period: 'night', price: 200 },
      { id: 'st8', time: '11:30 PM', period: 'night', price: 200 },
    ],
  },
  {
    id: 't2',
    name: 'Sathyam Cinemas',
    distance: '5.1 km',
    rating: 4.8,
    amenities: ['parking', 'food'],
    showtimes: [
      { id: 'st9', time: '10:00 AM', period: 'morning', price: 180 },
      { id: 'st10', time: '12:30 PM', period: 'afternoon', price: 220 },
      { id: 'st11', time: '04:00 PM', period: 'afternoon', price: 220 },
      { id: 'st12', time: '06:00 PM', period: 'evening', price: 280 },
      { id: 'st13', time: '09:30 PM', period: 'night', price: 220 },
    ],
  },
  {
    id: 't3',
    name: 'INOX: Marina Mall',
    distance: '3.8 km',
    rating: 4.3,
    amenities: ['parking'],
    showtimes: [
      { id: 'st14', time: '09:00 AM', period: 'morning', price: 130 },
      { id: 'st15', time: '11:30 AM', period: 'morning', price: 130 },
      { id: 'st16', time: '02:00 PM', period: 'afternoon', price: 170 },
      { id: 'st17', time: '05:00 PM', period: 'evening', price: 210 },
      { id: 'st18', time: '08:00 PM', period: 'night', price: 170 },
    ],
  },
  {
    id: 't4',
    name: 'Cinepolis: City Center',
    distance: '7.2 km',
    rating: 4.6,
    amenities: ['parking', 'food'],
    showtimes: [
      { id: 'st19', time: '10:30 AM', period: 'morning', price: 160 },
      { id: 'st20', time: '01:00 PM', period: 'afternoon', price: 190 },
      { id: 'st21', time: '04:30 PM', period: 'afternoon', price: 190 },
      { id: 'st22', time: '07:00 PM', period: 'evening', price: 240 },
      { id: 'st23', time: '10:30 PM', period: 'night', price: 190 },
    ],
  },
];

// ============================================================
// PAYMENT METHODS
// ============================================================
export const paymentMethods: PaymentMethod[] = [
  {
    id: 'bank_card',
    name: 'Bank Card',
    description: 'Visa, Mastercard',
    icon: 'CreditCard',
    color: '#3B82F6',
  },
  {
    id: 'easypaisa',
    name: 'Easypaisa',
    description: 'Pay via Mobile Wallet',
    icon: 'Wallet',
    color: '#10B981',
  },
  {
    id: 'jazzcash',
    name: 'JazzCash',
    description: 'Pay via Mobile Wallet',
    icon: 'Banknote',
    color: '#EF4444',
  },
  {
    id: 'upi',
    name: 'UPI',
    description: 'Google Pay, PhonePe, Paytm',
    icon: 'Smartphone',
    color: '#F97316',
  },
];

// ============================================================
// SEAT CONFIGURATION
// ============================================================
// MODIFY: Change rows and seats per row
export const SEAT_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const SEATS_PER_ROW = 8;
export const SEAT_PRICE = 150;

// Pre-defined booked seats (for demo)
export const PRE_BOOKED_SEATS = ['C4', 'C5', 'D2', 'D3', 'F6', 'F7', 'H1', 'H2'];

// Pakistani country code
export const PAKISTAN_CALLING_CODE = '+92';
