// ============================================================
// USER API ROUTER - CineFest
// ============================================================
// Handles user registration and lookup
// ENDPOINTS:
//   - user.register: Create a new user
//   - user.findByPhone: Find user by phone number
// ---------------------------------------------------------------

import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { createUser, findUserByPhone } from "../csv-data/storage";

export const userRouter = createRouter({
  /** Register a new user with phone number */
  register: publicQuery
    .input(z.object({
      phone: z.string().min(10).max(15),
      name: z.string().min(1).max(100),
      email: z.string().email().optional(),
    }))
    .mutation(({ input }) => {
      // Check if user already exists
      const existing = findUserByPhone(input.phone);
      if (existing) {
        return { success: false, message: "User already exists", user: existing };
      }

      // Create new user
      const user = createUser({
        id: `user_${Date.now()}`,
        phone: input.phone,
        name: input.name,
        email: input.email || '',
        createdAt: new Date().toISOString(),
      });

      return { success: true, message: "User registered successfully", user };
    }),

  /** Find a user by their phone number */
  findByPhone: publicQuery
    .input(z.object({
      phone: z.string().min(10).max(15),
    }))
    .query(({ input }) => {
      const user = findUserByPhone(input.phone);
      return user;
    }),
});
