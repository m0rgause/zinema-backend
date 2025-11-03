/**
 * Helper utilities untuk keperluan umum
 */

/**
 * Sleep/delay function
 * @param ms - Durasi delay dalam milliseconds
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Extract slug dari URL
 * @param url - URL lengkap
 * @returns slug dari URL
 */
export const extractSlug = (url: string): string => {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] || "";
};

/**
 * Clean text dengan menghilangkan whitespace berlebih
 * @param text - Text yang akan dibersihkan
 */
export const cleanText = (text: string): string => {
  return text.trim().replace(/\s+/g, " ");
};

/**
 * Parse rating dari string
 * @param ratingStr - String rating (contoh: "8.5/10" atau "8.5")
 */
export const parseRating = (ratingStr: string): number | null => {
  const match = ratingStr.match(/(\d+\.?\d*)/);
  if (match) {
    const rating = parseFloat(match[1]);
    return rating > 10 ? rating / 10 : rating;
  }
  return null;
};

/**
 * Parse duration dari string
 * @param durationStr - String duration (contoh: "120 min" atau "2h 30m")
 */
export const parseDuration = (durationStr: string): number | null => {
  // Format: "120 min" atau "2h 30m"
  const hourMatch = durationStr.match(/(\d+)\s*h/i);
  const minMatch = durationStr.match(/(\d+)\s*m/i);

  let totalMinutes = 0;

  if (hourMatch) {
    totalMinutes += parseInt(hourMatch[1]) * 60;
  }

  if (minMatch) {
    totalMinutes += parseInt(minMatch[1]);
  }

  // Jika format "120 min"
  if (!hourMatch && minMatch) {
    totalMinutes = parseInt(minMatch[1]);
  }

  // Jika format "120" (tanpa unit)
  if (!hourMatch && !minMatch) {
    const numberMatch = durationStr.match(/(\d+)/);
    if (numberMatch) {
      totalMinutes = parseInt(numberMatch[1]);
    }
  }

  return totalMinutes > 0 ? totalMinutes : null;
};

/**
 * Parse year dari string
 * @param yearStr - String year
 */
export const parseYear = (yearStr: string): number | null => {
  const match = yearStr.match(/(\d{4})/);
  return match ? parseInt(match[1]) : null;
};

/**
 * Sanitize filename untuk safe filesystem usage
 * @param filename - Nama file yang akan disanitize
 */
export const sanitizeFilename = (filename: string): string => {
  return filename.replace(/[^a-z0-9_-]/gi, "_").toLowerCase();
};

/**
 * Generate random string
 * @param length - Panjang string yang diinginkan
 */
export const randomString = (length: number = 8): string => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Chunk array menjadi sub-arrays dengan size tertentu
 * @param array - Array yang akan di-chunk
 * @param size - Ukuran setiap chunk
 */
export const chunkArray = <T>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

/**
 * Retry function dengan exponential backoff
 * @param fn - Function yang akan diretry
 * @param maxRetries - Maksimal retry attempts
 * @param baseDelay - Base delay dalam ms
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> => {
  let lastError: any;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt < maxRetries) {
        const delayMs = baseDelay * Math.pow(2, attempt - 1);
        await delay(delayMs);
      }
    }
  }

  throw lastError;
};

/**
 * Format bytes ke human readable format
 * @param bytes - Jumlah bytes
 * @param decimals - Jumlah decimal places
 */
export const formatBytes = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

/**
 * Truncate text dengan ellipsis
 * @param text - Text yang akan dipotong
 * @param maxLength - Panjang maksimal
 */
export const truncate = (text: string, maxLength: number = 100): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};
