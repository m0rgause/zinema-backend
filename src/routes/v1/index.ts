import { Router } from "express";
import contentRoutes from "./content.routes";

const router = Router();

/**
 * API v1 Routes
 * Base path: /api/v1
 */

// Content routes
router.use("/contents", contentRoutes);

export default router;
