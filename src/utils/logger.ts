import winston from "winston";
import { config } from "../config";

/**
 * Winston Logger
 * Untuk logging aplikasi dengan berbagai level
 */
export const logger = winston.createLogger({
  level: config.logging.level,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ timestamp, level, message, stack }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}${
        stack ? "\n" + stack : ""
      }`;
    })
  ),
  transports: [
    // Console output dengan warna
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ timestamp, level, message }) => {
          return `${timestamp} ${level}: ${message}`;
        })
      ),
    }),
    // Error log file
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),
    // Combined log file
    new winston.transports.File({
      filename: "logs/combined.log",
    }),
  ],
});
