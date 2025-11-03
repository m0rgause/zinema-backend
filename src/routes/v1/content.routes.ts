import { Router } from "express";
import { contentController } from "../../controllers/content.controller";
import { validate } from "../../middleware/validate";
import {
  getContentsSchema,
  getContentBySlugSchema,
} from "../../validators/content.validator";

const router = Router();

/**
 * Content Routes
 * Base path: /api/v1/contents
 */

// Get all contents dengan filtering
router.get(
  "/",
  validate(getContentsSchema, "query"),
  contentController.getContents
);

// Get trending contents
router.get("/trending", contentController.getTrendingContents);

// Get statistics
router.get("/statistics", contentController.getStatistics);

// Get latest movies
router.get("/movies/latest", contentController.getLatestMovies);

// Get latest series
router.get("/series/latest", contentController.getLatestSeries);

// Get single content by slug (harus di paling bawah)
router.get(
  "/:slug",
  validate(getContentBySlugSchema, "params"),
  contentController.getContentBySlug
);

export default router;
