import { config } from "./config";
import { connectDatabase, disconnectDatabase } from "./config/database";
import { createApp } from "./app";
import { logger } from "./utils/logger";

/**
 * Bootstrap Application
 * Entry point untuk aplikasi
 */
async function bootstrap() {
  try {
    // Connect ke database
    logger.info("🔌 Menghubungkan ke database...");
    await connectDatabase();

    // Create Express app
    const app = createApp();

    // Start server
    const PORT = config.port;
    const server = app.listen(PORT, () => {
      logger.info(`🚀 Server berjalan di http://localhost:${PORT}`);
      logger.info(`📊 Environment: ${config.nodeEnv}`);
      logger.info(`🌐 Health check: http://localhost:${PORT}/health`);
      logger.info(`🔗 API v1: http://localhost:${PORT}/api/v1`);
    });

    // Graceful shutdown
    const gracefulShutdown = async (signal: string) => {
      logger.info(`\n${signal} diterima. Menutup server...`);

      server.close(async () => {
        logger.info("Server ditutup");

        // Disconnect dari database
        await disconnectDatabase();

        process.exit(0);
      });

      // Force shutdown setelah 10 detik
      setTimeout(() => {
        logger.error("Forced shutdown karena timeout");
        process.exit(1);
      }, 10000);
    };

    // Handle shutdown signals
    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));

    // Handle uncaught errors
    process.on("unhandledRejection", (reason, promise) => {
      logger.error("Unhandled Rejection:", { reason, promise });
    });

    process.on("uncaughtException", (error) => {
      logger.error("Uncaught Exception:", error);
      process.exit(1);
    });
  } catch (error) {
    logger.error("❌ Gagal start aplikasi:", error);
    process.exit(1);
  }
}

// Start aplikasi
bootstrap();
