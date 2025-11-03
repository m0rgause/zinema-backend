import { Request, Response } from "express";
import { contentService } from "../services/content.service";
import { asyncHandler } from "../middleware/error-handler";

/**
 * Content Controller
 * Handle HTTP requests untuk Content endpoints
 */
export class ContentController {
  /**
   * GET /api/v1/contents
   * Mendapatkan list contents dengan filtering dan pagination
   */
  getContents = asyncHandler(async (req: Request, res: Response) => {
    const result = await contentService.getContents(req.query as any);

    res.json({
      success: true,
      message: "Berhasil mengambil data contents",
      ...result,
    });
  });

  /**
   * GET /api/v1/contents/:slug
   * Mendapatkan detail content berdasarkan slug
   */
  getContentBySlug = asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const content = await contentService.getContentBySlug(slug);

    res.json({
      success: true,
      message: "Berhasil mengambil detail content",
      data: content,
    });
  });

  /**
   * GET /api/v1/contents/movies/latest
   * Mendapatkan movies terbaru
   */
  getLatestMovies = asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 20 } = req.query;
    const result = await contentService.getLatestMovies(
      Number(page),
      Number(limit)
    );

    res.json({
      success: true,
      message: "Berhasil mengambil data movies terbaru",
      ...result,
    });
  });

  /**
   * GET /api/v1/contents/series/latest
   * Mendapatkan series terbaru
   */
  getLatestSeries = asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 20 } = req.query;
    const result = await contentService.getLatestSeries(
      Number(page),
      Number(limit)
    );

    res.json({
      success: true,
      message: "Berhasil mengambil data series terbaru",
      ...result,
    });
  });

  /**
   * GET /api/v1/contents/trending
   * Mendapatkan trending contents (rating tinggi)
   */
  getTrendingContents = asyncHandler(async (req: Request, res: Response) => {
    const { limit = 20 } = req.query;
    const contents = await contentService.getTrendingContents(Number(limit));

    res.json({
      success: true,
      message: "Berhasil mengambil data trending contents",
      data: contents,
    });
  });

  /**
   * GET /api/v1/contents/statistics
   * Mendapatkan statistik database
   */
  getStatistics = asyncHandler(async (req: Request, res: Response) => {
    const stats = await contentService.getStatistics();

    res.json({
      success: true,
      message: "Berhasil mengambil statistik",
      data: stats,
    });
  });
}

// Export singleton instance
export const contentController = new ContentController();
