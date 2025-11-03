import { prisma } from "../config/database";
import { Content, Prisma } from "../generated/prisma";
import { AppError } from "../middleware/error-handler";

/**
 * Content Service
 * Business logic untuk operasi Content
 */
export class ContentService {
  /**
   * Get list contents dengan filtering dan pagination
   */
  async getContents(params: {
    page: number;
    limit: number;
    type?: "MOVIE" | "SERIES";
    genre?: string;
    country?: string;
    year?: number;
    quality?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }) {
    const {
      page,
      limit,
      type,
      genre,
      country,
      year,
      quality,
      search,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = params;

    // Build where clause
    const where: Prisma.ContentWhereInput = {
      ...(type && { type }),
      ...(year && { year }),
      ...(quality && { quality: { contains: quality, mode: "insensitive" } }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { synopsis: { contains: search, mode: "insensitive" } },
        ],
      }),
      ...(genre && {
        genres: {
          some: {
            genre: {
              slug: genre,
            },
          },
        },
      }),
      ...(country && {
        countries: {
          some: {
            country: {
              code: country,
            },
          },
        },
      }),
    };

    // Get total count
    const total = await prisma.content.count({ where });

    // Get contents
    const contents = await prisma.content.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        [sortBy]: sortOrder,
      },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        _count: {
          select: {
            seasons: true,
            streamLinks: true,
            downloadLinks: true,
          },
        },
      },
    });

    return {
      data: contents,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Get single content by slug
   */
  async getContentBySlug(slug: string) {
    const content = await prisma.content.findUnique({
      where: { slug },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        actors: {
          include: {
            person: true,
          },
        },
        directors: {
          include: {
            person: true,
          },
        },
        keywords: {
          include: {
            keyword: true,
          },
        },
        streamLinks: {
          orderBy: {
            quality: "desc",
          },
        },
        downloadLinks: {
          orderBy: {
            quality: "desc",
          },
        },
        seasons: {
          include: {
            episodes: {
              orderBy: {
                episodeNumber: "asc",
              },
              include: {
                streamLinks: true,
                downloadLinks: true,
              },
            },
          },
          orderBy: {
            seasonNumber: "asc",
          },
        },
      },
    });

    if (!content) {
      throw new AppError(`Content dengan slug '${slug}' tidak ditemukan`, 404);
    }

    return content;
  }

  /**
   * Get latest movies
   */
  async getLatestMovies(page: number = 1, limit: number = 20) {
    return this.getContents({
      page,
      limit,
      type: "MOVIE",
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  }

  /**
   * Get latest series
   */
  async getLatestSeries(page: number = 1, limit: number = 20) {
    return this.getContents({
      page,
      limit,
      type: "SERIES",
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  }

  /**
   * Get trending contents (berdasarkan rating tinggi dan baru)
   */
  async getTrendingContents(limit: number = 20) {
    const contents = await prisma.content.findMany({
      where: {
        rating: {
          gte: 7.0,
        },
      },
      take: limit,
      orderBy: [{ rating: "desc" }, { createdAt: "desc" }],
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
      },
    });

    return contents;
  }

  /**
   * Get statistics
   */
  async getStatistics() {
    const [totalMovies, totalSeries, totalContents, recentContent] =
      await Promise.all([
        prisma.content.count({ where: { type: "MOVIE" } }),
        prisma.content.count({ where: { type: "SERIES" } }),
        prisma.content.count(),
        prisma.content.findFirst({
          orderBy: { createdAt: "desc" },
        }),
      ]);

    return {
      total: totalContents,
      movies: totalMovies,
      series: totalSeries,
      lastUpdated: recentContent?.createdAt || null,
    };
  }
}

// Export singleton instance
export const contentService = new ContentService();
