import express, { Application } from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import { config } from "./config";
import { apiRateLimiter } from "./middleware/rate-limit";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import routes from "./routes";
import { logger } from "./utils/logger";

/**
 * Create Express Application
 * Setup semua middleware dan routes
 */
export function createApp(): Application {
  const app = express();

  // ==================== SECURITY MIDDLEWARE ====================

  // Helmet - Security headers
  app.use(
    helmet({
      contentSecurityPolicy: false, // Disable CSP untuk development
    })
  );

  // CORS - Cross-Origin Resource Sharing
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "*",
      credentials: true,
    })
  );

  // ==================== PARSING MIDDLEWARE ====================

  // Body parser untuk JSON
  app.use(express.json({ limit: "10mb" }));

  // Body parser untuk URL-encoded
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  // ==================== LOGGING MIDDLEWARE ====================

  // Morgan HTTP logger
  if (config.nodeEnv === "development") {
    app.use(
      morgan("dev", {
        stream: {
          write: (message) => logger.info(message.trim()),
        },
      })
    );
  } else {
    app.use(
      morgan("combined", {
        stream: {
          write: (message) => logger.info(message.trim()),
        },
      })
    );
  }

  // ==================== RATE LIMITING ====================

  // Apply rate limiting ke semua /api routes
  app.use("/api", apiRateLimiter);

  // ==================== ROUTES ====================

  // Root endpoint
  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "Selamat datang di Zinema REST API",
      version: "1.0.0",
      documentation: "/api/v1/docs",
      endpoints: {
        health: "/health",
        api: "/api/v1",
      },
    });
  });

  // Main routes (includes /health and /api/v1)
  app.use("/api", routes);

  // ==================== ERROR HANDLING ====================

  // 404 handler - harus setelah semua routes
  app.use(notFoundHandler);

  // Global error handler - harus di paling akhir
  app.use(errorHandler);

  return app;
}
