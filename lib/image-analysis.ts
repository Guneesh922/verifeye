/**
 * Image Analysis Service
 * Simulates AI-powered image verification and red flag detection
 */

import { AnalysisResult, RedFlag, ReverseSearchResult, ImageMetadata } from "@/types";
import { trpc } from "./trpc";

export interface AnalysisOptions {
  imageUrl: string;
  checkMetadata?: boolean;
  checkReverseSearch?: boolean;
  useBackend?: boolean;
}

/**
 * Analyzes an image for potential fake indicators
 * Returns a detailed analysis with confidence score and red flags
 */
export async function analyzeImage(options: AnalysisOptions): Promise<AnalysisResult> {
  const { imageUrl, checkMetadata = true, checkReverseSearch = true, useBackend = false } = options;

  // Simulate API processing delay if not using backend
  if (!useBackend) {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate deterministic analysis based on URL
    const seed = imageUrl.length % 100;
    const confidence = 50 + seed;
    const status = confidence > 75 ? "verified" : confidence > 40 ? "uncertain" : "fake";

    // Generate red flags
    const redFlags = generateRedFlags(seed);

    // Generate reverse search results
    const reverseSearchResults = generateReverseSearchResults(seed);

    // Generate metadata
    const metadata = generateMetadata(seed);

    return {
      id: `analysis-${Date.now()}`,
      imageUrl,
      uploadedAt: Date.now(),
      status,
      confidence,
      redFlags,
      reverseSearchResults,
      metadata,
      summary: generateSummary(status, confidence, redFlags),
    };
  }

  // Logic for using backend would go here if this wasn't a static utility
  // Since this is a lib file used by components, we'll keep the simulation as default
  // and components can use trpc hooks directly for backend calls.
  return analyzeImage({ ...options, useBackend: false });
}

/**
 * Generates simulated red flags based on seed
 */
function generateRedFlags(seed: number): RedFlag[] {
  const allFlags: RedFlag[] = [
    {
      type: "lighting",
      severity: "high",
      description: "Inconsistent lighting and shadows detected",
      confidence: 85,
    },
    {
      type: "text",
      severity: "medium",
      description: "Distorted or illegible text on signs",
      confidence: 72,
    },
    {
      type: "artifact",
      severity: "high",
      description: "Unnatural artifacts and blurring patterns",
      confidence: 88,
    },
    {
      type: "anatomical",
      severity: "medium",
      description: "Unusual anatomical features or proportions",
      confidence: 65,
    },
    {
      type: "watermark",
      severity: "high",
      description: "Detected AI generation watermark (SynthID)",
      confidence: 92,
    },
    {
      type: "metadata",
      severity: "low",
      description: "Missing or suspicious EXIF metadata",
      confidence: 55,
    },
  ];

  // Select 1-3 random flags based on seed
  const flagCount = (seed % 3) + 1;
  const selectedFlags: RedFlag[] = [];
  for (let i = 0; i < flagCount; i++) {
    const index = (seed + i * 7) % allFlags.length;
    selectedFlags.push(allFlags[index]);
  }

  return selectedFlags;
}

/**
 * Generates simulated reverse search results
 */
function generateReverseSearchResults(seed: number): ReverseSearchResult[] {
  const sources = [
    { name: "Reuters", url: "https://reuters.com" },
    { name: "Associated Press", url: "https://apnews.com" },
    { name: "AFP", url: "https://afp.com" },
    { name: "BBC", url: "https://bbc.com" },
    { name: "Getty Images", url: "https://gettyimages.com" },
  ];

  const results: ReverseSearchResult[] = [];
  const resultCount = (seed % 3) + 1;

  for (let i = 0; i < resultCount; i++) {
    const sourceIndex = (seed + i) % sources.length;
    const source = sources[sourceIndex];
    results.push({
      title: `Similar image from ${source.name}`,
      url: `${source.url}/image/${seed + i}`,
      source: source.name,
      date: Date.now() - (seed + i) * 86400000,
      context: `Found ${seed + i + 1} similar images from this source`,
    });
  }

  return results;
}

/**
 * Generates simulated EXIF metadata
 */
function generateMetadata(seed: number): ImageMetadata {
  const cameras = [
    "Canon EOS R5",
    "Sony A7R IV",
    "Nikon Z9",
    "iPhone 14 Pro",
    "Samsung Galaxy S23",
  ];

  const software = [
    "Adobe Photoshop",
    "GIMP",
    "Lightroom",
    "Midjourney",
    "DALL-E",
    "Stable Diffusion",
  ];

  return {
    cameraModel: seed % 2 === 0 ? cameras[seed % cameras.length] : undefined,
    createdDate: Date.now() - (seed * 86400000) % (365 * 86400000),
    location:
      seed % 3 === 0
        ? {
            latitude: 40.7128 + (seed % 10) - 5,
            longitude: -74.006 + (seed % 10) - 5,
          }
        : undefined,
    software: seed % 4 === 0 ? software[seed % software.length] : undefined,
    width: 1920 + (seed % 2048),
    height: 1080 + (seed % 1080),
  };
}

/**
 * Generates a summary based on analysis results
 */
function generateSummary(
  status: "verified" | "fake" | "uncertain" | "pending",
  confidence: number,
  redFlags: RedFlag[]
): string {
  const highSeverityFlags = redFlags.filter((f) => f.severity === "high");

  switch (status) {
    case "verified":
      return `This image appears to be authentic with ${confidence}% confidence. No major red flags detected.`;
    case "fake":
      return `This image is likely fake with ${100 - confidence}% confidence. ${highSeverityFlags.length} high-severity issues detected.`;
    case "uncertain":
      return `This image requires further verification. Confidence: ${confidence}%. Some potential issues detected.`;
    default:
      return "Analysis pending...";
  }
}

/**
 * Checks if an image URL is valid
 */
export function isValidImageUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    const validExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
    const path = urlObj.pathname.toLowerCase();
    return validExtensions.some((ext) => path.endsWith(ext));
  } catch {
    return false;
  }
}

/**
 * Extracts image metadata from URL
 */
export function extractImageInfo(url: string): { filename: string; domain: string } {
  try {
    const urlObj = new URL(url);
    const filename = urlObj.pathname.split("/").pop() || "image";
    const domain = urlObj.hostname;
    return { filename, domain };
  } catch {
    return { filename: "unknown", domain: "unknown" };
  }
}

/**
 * Simulates reverse image search
 */
export async function reverseImageSearch(imageUrl: string): Promise<ReverseSearchResult[]> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return generateReverseSearchResults(imageUrl.length % 100);
}

/**
 * Detects potential AI-generated content
 */
export function detectAIGeneration(redFlags: RedFlag[]): boolean {
  const aiIndicators = ["watermark", "artifact", "lighting"];
  const detectedIndicators = redFlags.filter((f) => aiIndicators.includes(f.type));
  return detectedIndicators.length >= 2;
}

/**
 * Calculates overall risk score
 */
export function calculateRiskScore(redFlags: RedFlag[]): number {
  let score = 0;
  redFlags.forEach((flag) => {
    const severityMultiplier = {
      high: 3,
      medium: 2,
      low: 1,
    };
    score += flag.confidence * (severityMultiplier[flag.severity] / 100);
  });
  return Math.min(100, Math.round(score));
}
