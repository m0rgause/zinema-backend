import Joi from "joi";

/**
 * Validation schemas untuk Content endpoints
 */

// Validasi untuk get list contents
export const getContentsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  type: Joi.string().valid("MOVIE", "SERIES").optional(),
  genre: Joi.string().optional(),
  country: Joi.string().optional(),
  year: Joi.number().integer().min(1900).max(2100).optional(),
  quality: Joi.string().optional(),
  search: Joi.string().min(2).optional(),
  sortBy: Joi.string()
    .valid("createdAt", "rating", "year", "title")
    .default("createdAt"),
  sortOrder: Joi.string().valid("asc", "desc").default("desc"),
});

// Validasi untuk get single content by slug
export const getContentBySlugSchema = Joi.object({
  slug: Joi.string().required().min(3),
});

// Validasi untuk create content (jika diperlukan manual create via API)
export const createContentSchema = Joi.object({
  slug: Joi.string().required().min(3),
  title: Joi.string().required().min(1).max(255),
  type: Joi.string().valid("MOVIE", "SERIES").required(),
  originalTitle: Joi.string().max(255).optional().allow(null),
  synopsis: Joi.string().optional().allow(null),
  posterUrl: Joi.string().uri().optional().allow(null),
  backdropUrl: Joi.string().uri().optional().allow(null),
  trailerUrl: Joi.string().uri().optional().allow(null),
  rating: Joi.number().min(0).max(10).optional().allow(null),
  year: Joi.number().integer().min(1900).max(2100).optional().allow(null),
  duration: Joi.number().integer().optional().allow(null),
  quality: Joi.string().max(50).optional().allow(null),
  releaseDate: Joi.date().optional().allow(null),
  totalEpisodes: Joi.number().integer().optional().allow(null),
  status: Joi.string().max(50).optional().allow(null),
});

// Validasi untuk update content
export const updateContentSchema = Joi.object({
  title: Joi.string().min(1).max(255).optional(),
  originalTitle: Joi.string().max(255).optional().allow(null),
  synopsis: Joi.string().optional().allow(null),
  posterUrl: Joi.string().uri().optional().allow(null),
  backdropUrl: Joi.string().uri().optional().allow(null),
  trailerUrl: Joi.string().uri().optional().allow(null),
  rating: Joi.number().min(0).max(10).optional().allow(null),
  year: Joi.number().integer().min(1900).max(2100).optional().allow(null),
  duration: Joi.number().integer().optional().allow(null),
  quality: Joi.string().max(50).optional().allow(null),
  releaseDate: Joi.date().optional().allow(null),
  totalEpisodes: Joi.number().integer().optional().allow(null),
  status: Joi.string().max(50).optional().allow(null),
}).min(1); // At least satu field harus diupdate
