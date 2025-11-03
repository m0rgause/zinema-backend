import { PrismaClient } from "../generated/prisma";
import { logger } from "../utils/logger";

/**
 * Prisma Client Singleton
 * Mencegah multiple instance di development dengan hot reload
 */
declare global {
  var prisma: PrismaClient | undefined;
}

// Inisialisasi Prisma Client
export const prisma =
  global.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

// Di development, simpan instance ke global untuk hot reload
if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}

/**
 * Koneksi ke database
 * Melakukan test connection saat aplikasi start
 */
export async function connectDatabase(): Promise<void> {
  try {
    await prisma.$connect();
    logger.info("✅ Database terhubung");
  } catch (error) {
    logger.error("❌ Gagal terhubung ke database:", error);
    process.exit(1);
  }
}

/**
 * Disconnect dari database
 * Dipanggil saat aplikasi shutdown
 */
export async function disconnectDatabase(): Promise<void> {
  try {
    await prisma.$disconnect();
    logger.info("Database disconnected");
  } catch (error) {
    logger.error("Error saat disconnect database:", error);
  }
}

// Graceful shutdown
process.on("beforeExit", async () => {
  await disconnectDatabase();
});
