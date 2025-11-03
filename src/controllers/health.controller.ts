import { Request, Response } from "express";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";

/**
 * Health Controller
 * Endpoint untuk health check dan status aplikasi
 */
export class HealthController {
  /**
   * GET /health
   * Basic health check endpoint
   */
  healthCheck = asyncHandler(async (req: Request, res: Response) => {
    res.json({
      success: true,
      message: "Server berjalan dengan baik",
      timestamp: new Date().toISOString(),
    });
  });

  /**
   * GET /health/database
   * Check database connection
   */
  databaseCheck = asyncHandler(async (req: Request, res: Response) => {
    try {
      // Test database connection dengan simple query
      await prisma.$queryRaw`SELECT 1`;

      res.json({
        success: true,
        message: "Database terhubung dengan baik",
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(503).json({
        success: false,
        message: "Database tidak terhubung",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      });
    }
  });

  /**
   * GET /health/status
   * Comprehensive status check
   */
  statusCheck = asyncHandler(async (req: Request, res: Response) => {
    const startTime = Date.now();

    // Check database
    let dbStatus = "healthy";
    let dbResponseTime = 0;

    try {
      const dbStart = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      dbResponseTime = Date.now() - dbStart;
    } catch (error) {
      dbStatus = "unhealthy";
    }

    const responseTime = Date.now() - startTime;

    res.json({
      success: true,
      message: "Status check completed",
      data: {
        server: {
          status: "healthy",
          uptime: process.uptime(),
          memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
            unit: "MB",
          },
        },
        database: {
          status: dbStatus,
          responseTime: `${dbResponseTime}ms`,
        },
        responseTime: `${responseTime}ms`,
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || "development",
      },
    });
  });
}

// Export singleton instance
export const healthController = new HealthController();
