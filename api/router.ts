// ============================================================
// MAIN API ROUTER - CineFest
// ============================================================
// All API routes are registered here
// Add new routers by importing them and adding to appRouter
// ---------------------------------------------------------------

import { createRouter, publicQuery } from "./middleware";
import { userRouter } from "./routers/user";
import { bookingRouter } from "./routers/booking";

export const appRouter = createRouter({
  // Health check endpoint
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),

  // User routes: handles login/signup
  // Endpoints: user.register, user.findByPhone
  user: userRouter,

  // Booking routes: handles ticket bookings
  // Endpoints: booking.create, booking.getByUser, booking.getAll
  booking: bookingRouter,
});

export type AppRouter = typeof appRouter;
