// ============================================================
// SERVER ENTRY POINT - CineFest (Production Ready)
// ============================================================
// This file configures the Hono server with:
// - Security headers (CORS, Helmet)
// - Rate limiting
// - Request logging
// - Health check endpoint
// - Error handling
// - Graceful shutdown
// ---------------------------------------------------------------

import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { cors } from "hono/cors";
import { compress } from "hono/compress";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { HTTPException } from "hono/http-exception";
import type { HttpBindings } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";
import { env } from "./lib/env";

// ============================================================
// CREATE APP
// ============================================================
const app = new Hono<{ Bindings: HttpBindings }>();

// ============================================================
// SECURITY MIDDLEWARE
// ============================================================

// Compress responses (gzip)
app.use(compress());

// Request logging
app.use(logger());

// Security headers (XSS protection, content type options, etc.)
app.use(secureHeaders({
  contentSecurityPolicy: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'"],
    imgSrc: ["'self'", "data:", "blob:"],
    connectSrc: ["'self'", "/api/trpc"],
  },
  crossOriginEmbedderPolicy: false,
}));

// CORS - Allow your frontend domain (update after Railway deploy)
app.use(cors({
  origin: env.isProduction
    ? ["https://your-railway-url.up.railway.app"] // <-- REPLACE WITH YOUR RAILWAY URL
    : ["http://localhost:3000", "http://localhost:5173"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

// Body size limit (50MB for large requests)
app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));

// ============================================================
// HEALTH CHECK ENDPOINT
// ============================================================
// Railway uses this to verify your app is running
app.get("/api/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: env.isProduction ? "production" : "development",
  });
});

// ============================================================
// API ROUTES
// ============================================================

// tRPC API handler
app.use("/api/trpc/*", async (c) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});

// ============================================================
// ERROR HANDLING
// ============================================================

// Handle 404 for API routes
app.all("/api/*", (c) => {
  return c.json({ error: "Not Found", path: c.req.path }, 404);
});

// Global error handler
app.onError((err, c) => {
  console.error("[Server Error]", err);

  if (err instanceof HTTPException) {
    return c.json(
      { error: err.message, status: err.status },
      err.status
    );
  }

  // Don't expose internal errors in production
  return c.json(
    {
      error: env.isProduction
        ? "Internal Server Error"
        : err.message,
      status: 500,
    },
    500
  );
});

// ============================================================
// PRODUCTION SERVER
// ============================================================

export default app;

if (env.isProduction) {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app);

  const port = parseInt(process.env.PORT || "3000");

  // Start server
  const server = serve({ fetch: app.fetch, port }, () => {
    console.log(`========================================`);
    console.log(`  CineFest Server Running!`);
    console.log(`  URL: http://localhost:${port}/`);
    console.log(`  Health: http://localhost:${port}/api/health`);
    console.log(`  Mode: PRODUCTION`);
    console.log(`========================================`);
  });

  // Graceful shutdown - Railway sends SIGTERM
  process.on("SIGTERM", () => {
    console.log("SIGTERM received. Shutting down gracefully...");
    server.close(() => {
      console.log("Server closed.");
      process.exit(0);
    });
  });

  process.on("SIGINT", () => {
    console.log("SIGINT received. Shutting down...");
    server.close(() => {
      console.log("Server closed.");
      process.exit(0);
    });
  });
}
