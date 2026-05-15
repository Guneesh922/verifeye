/**
 * Shared TypeScript types for VerifEye app
 */

export type VerificationStatus = "verified" | "fake" | "uncertain" | "pending";
export type ConflictZone = "ukraine" | "gaza" | "middle-east" | "other" | "scam" | "fake-news";
export type ImageCategory = "military" | "civilian" | "infrastructure" | "casualty" | "other" | "scam" | "fake-news";

/**
 * Represents a verified or analyzed image
 */
export interface VerifiedImage {
  id: string;
  url: string;
  title: string;
  description: string;
  source: string; // e.g., "Reuters", "AP", "AFP"
  status: VerificationStatus;
  conflictZone: ConflictZone;
  category: ImageCategory;
  timestamp: number; // Unix timestamp
  confidence: number; // 0-100
  location?: {
    latitude: number;
    longitude: number;
    place?: string;
  };
}

/**
 * Represents AI analysis results for an uploaded image
 */
export interface AnalysisResult {
  id: string;
  imageUrl: string;
  uploadedAt: number;
  status: VerificationStatus;
  confidence: number; // 0-100
  redFlags: RedFlag[];
  reverseSearchResults: ReverseSearchResult[];
  metadata?: ImageMetadata;
  summary: string;
}

/**
 * Represents a detected red flag in an image
 */
export interface RedFlag {
  type: "lighting" | "text" | "artifact" | "anatomical" | "watermark" | "metadata";
  severity: "low" | "medium" | "high";
  description: string;
  confidence: number; // 0-100
}

/**
 * Represents a result from reverse image search
 */
export interface ReverseSearchResult {
  title: string;
  url: string;
  source: string;
  date?: number;
  context?: string;
}

/**
 * Represents EXIF and other image metadata
 */
export interface ImageMetadata {
  cameraModel?: string;
  createdDate?: number;
  location?: {
    latitude: number;
    longitude: number;
  };
  software?: string;
  width?: number;
  height?: number;
}

/**
 * Represents a trending fake alert
 */
export interface TrendingFake {
  id: string;
  fakeImageUrl: string;
  authenticImageUrl?: string;
  title: string;
  description: string;
  factCheckUrl: string;
  source: string; // e.g., "Snopes", "PolitiFact", "AFP Fact Check"
  conflictZone: ConflictZone;
  timesShared: number;
  detectedAt: number;
  debunkedAt: number;
}

/**
 * Represents a community report submission
 */
export interface CommunityReport {
  id: string;
  imageUrl: string;
  reason: string;
  conflictZone: ConflictZone;
  category: ImageCategory;
  sourceUrl?: string;
  submittedAt: number;
  status: "pending" | "reviewed" | "approved" | "rejected";
}

/**
 * Represents a user's verification history entry
 */
export interface HistoryEntry {
  id: string;
  imageUrl: string;
  analysisResult: AnalysisResult;
  savedAt: number;
}
