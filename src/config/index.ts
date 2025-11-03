import dotenv from "dotenv";

dotenv.config();

export const config = {
  baseUrl: process.env.BASE_URL || "https://jav.guru/",
  requestDelay: parseInt(process.env.REQUEST_DELAY_MS || "2000"),
  maxConcurrentRequests: parseInt(process.env.MAX_CONCURRENT_REQUESTS || "3"),
  requestTimeout: parseInt(process.env.REQUEST_TIMEOUT_MS || "30000"),
  maxRetries: parseInt(process.env.MAX_RETRIES || "3"),
  logLevel: process.env.LOG_LEVEL || "info",
};
