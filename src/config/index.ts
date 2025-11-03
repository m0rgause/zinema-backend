import dotenv from "dotenv";

// Load environment variables dari file .env
dotenv.config();

/**
 * Konfigurasi aplikasi
 * Semua nilai diambil dari environment variables dengan fallback ke nilai default
 */
export const config = {
  // Konfigurasi server
  port: parseInt(process.env.PORT || "3000"),
  nodeEnv: process.env.NODE_ENV || "development",

  // Konfigurasi scraper
  scraper: {
    baseUrl: process.env.BASE_URL || "https://tv11.melongmovies.com",
    requestDelay: parseInt(process.env.REQUEST_DELAY_MS || "1000"),
    maxConcurrentRequests: parseInt(process.env.MAX_CONCURRENT_REQUESTS || "3"),
    requestTimeout: parseInt(process.env.REQUEST_TIMEOUT_MS || "30000"),
    maxRetries: parseInt(process.env.MAX_RETRIES || "3"),
  },

  // Konfigurasi scheduler (2x sehari)
  scheduler: {
    morningTime: process.env.SCRAPER_MORNING_TIME || "0 10 * * *",
    eveningTime: process.env.SCRAPER_EVENING_TIME || "0 22 * * *",
    timezone: process.env.SCRAPER_TIMEZONE || "Asia/Jakarta",
    pagesMovies: parseInt(process.env.SCRAPER_PAGES_MOVIES || "5"),
    pagesSeries: parseInt(process.env.SCRAPER_PAGES_SERIES || "3"),
  },

  // Konfigurasi database
  database: {
    url: process.env.DATABASE_URL || "",
  },

  // Konfigurasi Redis (optional)
  redis: {
    host: process.env.REDIS_HOST || "localhost",
    port: parseInt(process.env.REDIS_PORT || "6379"),
    password: process.env.REDIS_PASSWORD || undefined,
  },

  // Konfigurasi logging
  logging: {
    level: process.env.LOG_LEVEL || "info",
  },

  // Konfigurasi API security
  api: {
    rateLimitWindowMs: parseInt(
      process.env.API_RATE_LIMIT_WINDOW_MS || "900000"
    ), // 15 menit
    rateLimitMaxRequests: parseInt(
      process.env.API_RATE_LIMIT_MAX_REQUESTS || "100"
    ),
  },

  // Konfigurasi notifikasi (optional)
  notifications: {
    webhookUrl: process.env.NOTIFICATION_WEBHOOK_URL || "",
    email: process.env.NOTIFICATION_EMAIL || "",
  },
};
