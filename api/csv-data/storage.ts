// ============================================================
// CSV STORAGE SYSTEM - CineFest
// ============================================================
// This file handles all CSV read/write operations.
// USER DATA is stored in: api/csv-data/users.csv
// BOOKING DATA is stored in: api/csv-data/bookings.csv
//
// TO VIEW/EDIT DATA: Open these CSV files in Excel or any text editor
// ---------------------------------------------------------------

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

// Path where CSV files are stored
const DATA_DIR = join(process.cwd(), 'api', 'csv-data');

// CSV file paths
const USERS_CSV = join(DATA_DIR, 'users.csv');
const BOOKINGS_CSV = join(DATA_DIR, 'bookings.csv');

/** Ensure the data directory and CSV files exist */
function initStorage() {
  // Create directory if it doesn't exist
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }

  // Create users.csv with headers if it doesn't exist
  if (!existsSync(USERS_CSV)) {
    // Columns: id,phone,name,email,createdAt
    writeFileSync(USERS_CSV, 'id,phone,name,email,createdAt\n');
  }

  // Create bookings.csv with headers if it doesn't exist
  if (!existsSync(BOOKINGS_CSV)) {
    // Columns: id,userPhone,movieId,movieTitle,theaterName,date,time,seats,totalAmount,paymentMethod,status,createdAt
    writeFileSync(BOOKINGS_CSV, 'id,userPhone,movieId,movieTitle,theaterName,date,time,seats,totalAmount,paymentMethod,status,createdAt\n');
  }
}

/** Parse a CSV line, handling quoted values */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (const char of line) {
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/** Convert an array of values to a CSV line */
function toCSVLine(values: string[]): string {
  return values.map(v => {
    // Quote values that contain commas or quotes
    if (v.includes(',') || v.includes('"')) {
      return `"${v.replace(/"/g, '""')}"`;
    }
    return v;
  }).join(',') + '\n';
}

// ============================================================
// USER OPERATIONS
// ============================================================

/** Get all users from CSV */
export function getAllUsers(): Array<{
  id: string;
  phone: string;
  name: string;
  email: string;
  createdAt: string;
}> {
  initStorage();
  const content = readFileSync(USERS_CSV, 'utf-8');
  const lines = content.trim().split('\n');
  // Skip header line (line 0)
  return lines.slice(1).map(line => {
    const cols = parseCSVLine(line);
    return {
      id: cols[0] || '',
      phone: cols[1] || '',
      name: cols[2] || '',
      email: cols[3] || '',
      createdAt: cols[4] || '',
    };
  }).filter(u => u.id); // Filter out empty lines
}

/** Find a user by phone number */
export function findUserByPhone(phone: string) {
  const users = getAllUsers();
  return users.find(u => u.phone === phone) || null;
}

/** Create a new user in CSV */
export function createUser(user: {
  id: string;
  phone: string;
  name: string;
  email?: string;
  createdAt: string;
}) {
  initStorage();
  const line = toCSVLine([
    user.id,
    user.phone,
    user.name,
    user.email || '',
    user.createdAt,
  ]);
  writeFileSync(USERS_CSV, line, { flag: 'a' });
  return user;
}

// ============================================================
// BOOKING OPERATIONS
// ============================================================

/** Get all bookings from CSV */
export function getAllBookings(): Array<{
  id: string;
  userPhone: string;
  movieId: string;
  movieTitle: string;
  theaterName: string;
  date: string;
  time: string;
  seats: string;
  totalAmount: string;
  paymentMethod: string;
  status: string;
  createdAt: string;
}> {
  initStorage();
  const content = readFileSync(BOOKINGS_CSV, 'utf-8');
  const lines = content.trim().split('\n');
  // Skip header line (line 0)
  return lines.slice(1).map(line => {
    const cols = parseCSVLine(line);
    return {
      id: cols[0] || '',
      userPhone: cols[1] || '',
      movieId: cols[2] || '',
      movieTitle: cols[3] || '',
      theaterName: cols[4] || '',
      date: cols[5] || '',
      time: cols[6] || '',
      seats: cols[7] || '',
      totalAmount: cols[8] || '0',
      paymentMethod: cols[9] || '',
      status: cols[10] || '',
      createdAt: cols[11] || '',
    };
  }).filter(b => b.id); // Filter out empty lines
}

/** Get bookings for a specific user */
export function getBookingsByUser(phone: string) {
  const bookings = getAllBookings();
  return bookings.filter(b => b.userPhone === phone);
}

/** Create a new booking in CSV */
export function createBooking(booking: {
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
  status: string;
  createdAt: string;
}) {
  initStorage();
  const line = toCSVLine([
    booking.id,
    booking.userPhone,
    booking.movieId,
    booking.movieTitle,
    booking.theaterName,
    booking.date,
    booking.time,
    booking.seats.join(';'), // Seats separated by semicolon
    booking.totalAmount.toString(),
    booking.paymentMethod,
    booking.status,
    booking.createdAt,
  ]);
  writeFileSync(BOOKINGS_CSV, line, { flag: 'a' });
  return booking;
}
