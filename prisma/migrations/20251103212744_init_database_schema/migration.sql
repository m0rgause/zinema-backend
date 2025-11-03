-- CreateEnum
CREATE TYPE "ContentType" AS ENUM ('MOVIE', 'SERIES');

-- CreateEnum
CREATE TYPE "ScraperType" AS ENUM ('HOME', 'LATEST_MOVIES', 'SERIES_LIST', 'MOVIE_DETAIL', 'SERIES_DETAIL', 'SEARCH');

-- CreateEnum
CREATE TYPE "ScraperStatus" AS ENUM ('PENDING', 'RUNNING', 'COMPLETED', 'FAILED', 'CANCELLED');

-- CreateTable
CREATE TABLE "contents" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" "ContentType" NOT NULL,
    "posterUrl" TEXT,
    "backdropUrl" TEXT,
    "synopsis" TEXT,
    "releaseDate" TIMESTAMP(3),
    "year" INTEGER,
    "rating" DOUBLE PRECISION,
    "ratingCount" INTEGER NOT NULL DEFAULT 0,
    "duration" INTEGER,
    "totalSeasons" INTEGER,
    "totalEpisodes" INTEGER,
    "status" TEXT,
    "quality" TEXT,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "publishedAt" TIMESTAMP(3),

    CONSTRAINT "contents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "seasons" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "seasonNumber" INTEGER NOT NULL,
    "title" TEXT,
    "overview" TEXT,
    "posterUrl" TEXT,
    "airDate" TIMESTAMP(3),
    "episodeCount" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "seasons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "episodes" (
    "id" TEXT NOT NULL,
    "seasonId" TEXT NOT NULL,
    "episodeNumber" INTEGER NOT NULL,
    "title" TEXT,
    "overview" TEXT,
    "stillUrl" TEXT,
    "airDate" TIMESTAMP(3),
    "duration" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "episodes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "genres" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "genres_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "countries" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "countries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "people" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "profileUrl" TEXT,
    "bio" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "people_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "keywords" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "keywords_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "content_genres" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "genreId" TEXT NOT NULL,

    CONSTRAINT "content_genres_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "content_countries" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "countryId" TEXT NOT NULL,

    CONSTRAINT "content_countries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "content_actors" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "personId" TEXT NOT NULL,
    "character" TEXT,
    "order" INTEGER,

    CONSTRAINT "content_actors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "content_directors" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "personId" TEXT NOT NULL,

    CONSTRAINT "content_directors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "content_keywords" (
    "id" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "keywordId" TEXT NOT NULL,

    CONSTRAINT "content_keywords_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stream_links" (
    "id" TEXT NOT NULL,
    "contentId" TEXT,
    "episodeId" TEXT,
    "serverName" TEXT NOT NULL,
    "embedUrl" TEXT NOT NULL,
    "quality" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stream_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "download_links" (
    "id" TEXT NOT NULL,
    "contentId" TEXT,
    "episodeId" TEXT,
    "provider" TEXT NOT NULL,
    "quality" TEXT NOT NULL,
    "format" TEXT NOT NULL,
    "size" TEXT,
    "url" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "download_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scraper_logs" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "type" "ScraperType" NOT NULL,
    "status" "ScraperStatus" NOT NULL,
    "itemsFound" INTEGER NOT NULL DEFAULT 0,
    "itemsSaved" INTEGER NOT NULL DEFAULT 0,
    "itemsFailed" INTEGER NOT NULL DEFAULT 0,
    "errors" JSONB,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),
    "duration" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "scraper_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "contents_slug_key" ON "contents"("slug");

-- CreateIndex
CREATE INDEX "contents_slug_idx" ON "contents"("slug");

-- CreateIndex
CREATE INDEX "contents_type_idx" ON "contents"("type");

-- CreateIndex
CREATE INDEX "contents_releaseDate_idx" ON "contents"("releaseDate");

-- CreateIndex
CREATE INDEX "contents_rating_idx" ON "contents"("rating");

-- CreateIndex
CREATE INDEX "contents_year_idx" ON "contents"("year");

-- CreateIndex
CREATE INDEX "seasons_contentId_idx" ON "seasons"("contentId");

-- CreateIndex
CREATE UNIQUE INDEX "seasons_contentId_seasonNumber_key" ON "seasons"("contentId", "seasonNumber");

-- CreateIndex
CREATE INDEX "episodes_seasonId_idx" ON "episodes"("seasonId");

-- CreateIndex
CREATE UNIQUE INDEX "episodes_seasonId_episodeNumber_key" ON "episodes"("seasonId", "episodeNumber");

-- CreateIndex
CREATE UNIQUE INDEX "genres_slug_key" ON "genres"("slug");

-- CreateIndex
CREATE INDEX "genres_slug_idx" ON "genres"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "countries_code_key" ON "countries"("code");

-- CreateIndex
CREATE INDEX "countries_code_idx" ON "countries"("code");

-- CreateIndex
CREATE UNIQUE INDEX "people_slug_key" ON "people"("slug");

-- CreateIndex
CREATE INDEX "people_slug_idx" ON "people"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "keywords_slug_key" ON "keywords"("slug");

-- CreateIndex
CREATE INDEX "keywords_slug_idx" ON "keywords"("slug");

-- CreateIndex
CREATE INDEX "content_genres_contentId_idx" ON "content_genres"("contentId");

-- CreateIndex
CREATE INDEX "content_genres_genreId_idx" ON "content_genres"("genreId");

-- CreateIndex
CREATE UNIQUE INDEX "content_genres_contentId_genreId_key" ON "content_genres"("contentId", "genreId");

-- CreateIndex
CREATE INDEX "content_countries_contentId_idx" ON "content_countries"("contentId");

-- CreateIndex
CREATE INDEX "content_countries_countryId_idx" ON "content_countries"("countryId");

-- CreateIndex
CREATE UNIQUE INDEX "content_countries_contentId_countryId_key" ON "content_countries"("contentId", "countryId");

-- CreateIndex
CREATE INDEX "content_actors_contentId_idx" ON "content_actors"("contentId");

-- CreateIndex
CREATE INDEX "content_actors_personId_idx" ON "content_actors"("personId");

-- CreateIndex
CREATE UNIQUE INDEX "content_actors_contentId_personId_key" ON "content_actors"("contentId", "personId");

-- CreateIndex
CREATE INDEX "content_directors_contentId_idx" ON "content_directors"("contentId");

-- CreateIndex
CREATE INDEX "content_directors_personId_idx" ON "content_directors"("personId");

-- CreateIndex
CREATE UNIQUE INDEX "content_directors_contentId_personId_key" ON "content_directors"("contentId", "personId");

-- CreateIndex
CREATE INDEX "content_keywords_contentId_idx" ON "content_keywords"("contentId");

-- CreateIndex
CREATE INDEX "content_keywords_keywordId_idx" ON "content_keywords"("keywordId");

-- CreateIndex
CREATE UNIQUE INDEX "content_keywords_contentId_keywordId_key" ON "content_keywords"("contentId", "keywordId");

-- CreateIndex
CREATE INDEX "stream_links_contentId_idx" ON "stream_links"("contentId");

-- CreateIndex
CREATE INDEX "stream_links_episodeId_idx" ON "stream_links"("episodeId");

-- CreateIndex
CREATE INDEX "download_links_contentId_idx" ON "download_links"("contentId");

-- CreateIndex
CREATE INDEX "download_links_episodeId_idx" ON "download_links"("episodeId");

-- CreateIndex
CREATE INDEX "download_links_quality_idx" ON "download_links"("quality");

-- CreateIndex
CREATE INDEX "scraper_logs_type_idx" ON "scraper_logs"("type");

-- CreateIndex
CREATE INDEX "scraper_logs_status_idx" ON "scraper_logs"("status");

-- CreateIndex
CREATE INDEX "scraper_logs_createdAt_idx" ON "scraper_logs"("createdAt");

-- AddForeignKey
ALTER TABLE "seasons" ADD CONSTRAINT "seasons_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "episodes" ADD CONSTRAINT "episodes_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "seasons"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_genres" ADD CONSTRAINT "content_genres_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_genres" ADD CONSTRAINT "content_genres_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "genres"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_countries" ADD CONSTRAINT "content_countries_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_countries" ADD CONSTRAINT "content_countries_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "countries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_actors" ADD CONSTRAINT "content_actors_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_actors" ADD CONSTRAINT "content_actors_personId_fkey" FOREIGN KEY ("personId") REFERENCES "people"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_directors" ADD CONSTRAINT "content_directors_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_directors" ADD CONSTRAINT "content_directors_personId_fkey" FOREIGN KEY ("personId") REFERENCES "people"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_keywords" ADD CONSTRAINT "content_keywords_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "content_keywords" ADD CONSTRAINT "content_keywords_keywordId_fkey" FOREIGN KEY ("keywordId") REFERENCES "keywords"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stream_links" ADD CONSTRAINT "stream_links_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stream_links" ADD CONSTRAINT "stream_links_episodeId_fkey" FOREIGN KEY ("episodeId") REFERENCES "episodes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "download_links" ADD CONSTRAINT "download_links_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "contents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "download_links" ADD CONSTRAINT "download_links_episodeId_fkey" FOREIGN KEY ("episodeId") REFERENCES "episodes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
