import rateLimit from "express-rate-limit";
import { config } from "../config";

/**
 * Rate Limiter untuk API
 * Membatasi jumlah request dari satu IP dalam periode waktu tertentu
 */
export const apiRateLimiter = rateLimit({
  windowMs: config.api.rateLimitWindowMs, // 15 menit
  max: config.api.rateLimitMaxRequests, // maksimal 100 request per window
  message: {
    success: false,
    message: "Terlalu banyak request, silakan coba lagi nanti",
  },
  standardHeaders: true, // Return rate limit info di `RateLimit-*` headers
  legacyHeaders: false, // Disable `X-RateLimit-*` headers
  // Skip rate limiting untuk certain routes jika diperlukan
  skip: (req) => {
    // Contoh: skip untuk health check
    return req.path === "/health";
  },
});

/**
 * Strict Rate Limiter untuk sensitive endpoints
 * Misal: scraper manual trigger, admin endpoints
 */
export const strictRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 jam
  max: 10, // maksimal 10 request per jam
  message: {
    success: false,
    message: "Terlalu banyak request untuk endpoint ini, coba lagi dalam 1 jam",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
