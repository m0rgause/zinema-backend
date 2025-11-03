import { Router } from "express";
import v1Routes from "./v1";
import { healthController } from "../controllers/health.controller";

const router = Router();

/**
 * Main Router
 * Menggabungkan semua routes
 */

// Health check endpoints
router.get("/health", healthController.healthCheck);
router.get("/health/database", healthController.databaseCheck);
router.get("/health/status", healthController.statusCheck);

// API v1 routes
router.use("/v1", v1Routes);

export default router;
