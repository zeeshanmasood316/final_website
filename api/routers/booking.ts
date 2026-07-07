// ============================================================
// BOOKING API ROUTER - CineFest
// ============================================================
// Handles ticket booking creation and retrieval
// ENDPOINTS:
//   - booking.create: Create a new booking
//   - booking.getByUser: Get all bookings for a user
//   - booking.getAll: Get all bookings (admin)
// ---------------------------------------------------------------

import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { createBooking, getBookingsByUser, getAllBookings } from "../csv-data/storage";

export const bookingRouter = createRouter({
  /** Create a new ticket booking */
  create: publicQuery
    .input(z.object({
      userPhone: z.string().min(10).max(15),
      movieId: z.string(),
      movieTitle: z.string(),
      theaterName: z.string(),
      date: z.string(),
      time: z.string(),
      seats: z.array(z.string()),
      totalAmount: z.number(),
      paymentMethod: z.string(),
    }))
    .mutation(({ input }) => {
      const booking = createBooking({
        id: `booking_${Date.now()}`,
        ...input,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      });

      return { success: true, message: "Booking confirmed!", booking };
    }),

  /** Get all bookings for a specific user (by phone) */
  getByUser: publicQuery
    .input(z.object({
      phone: z.string().min(10).max(15),
    }))
    .query(({ input }) => {
      return getBookingsByUser(input.phone);
    }),

  /** Get all bookings (for admin/dashboard use) */
  getAll: publicQuery.query(() => {
    return getAllBookings();
  }),
});
