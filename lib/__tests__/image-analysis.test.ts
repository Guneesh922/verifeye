import { describe, it, expect, vi } from "vitest";
import {
  analyzeImage,
  isValidImageUrl,
  extractImageInfo,
  detectAIGeneration,
  calculateRiskScore,
} from "../image-analysis";

describe("Image Analysis Service", () => {
  describe("analyzeImage", () => {
    it("should return analysis result with valid structure", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(result).toHaveProperty("id");
      expect(result).toHaveProperty("imageUrl");
      expect(result).toHaveProperty("uploadedAt");
      expect(result).toHaveProperty("status");
      expect(result).toHaveProperty("confidence");
      expect(result).toHaveProperty("redFlags");
      expect(result).toHaveProperty("reverseSearchResults");
      expect(result).toHaveProperty("metadata");
      expect(result).toHaveProperty("summary");
    });

    it("should return valid status values", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(["verified", "fake", "uncertain", "pending"]).toContain(result.status);
    });

    it("should return confidence score between 0-100", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(result.confidence).toBeGreaterThanOrEqual(0);
      expect(result.confidence).toBeLessThanOrEqual(100);
    });

    it("should generate red flags", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(result.redFlags.length).toBeGreaterThan(0);
      result.redFlags.forEach((flag) => {
        expect(["lighting", "text", "artifact", "anatomical", "watermark", "metadata"]).toContain(
          flag.type
        );
        expect(["low", "medium", "high"]).toContain(flag.severity);
        expect(flag.confidence).toBeGreaterThanOrEqual(0);
        expect(flag.confidence).toBeLessThanOrEqual(100);
      });
    });

    it("should generate reverse search results", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(result.reverseSearchResults.length).toBeGreaterThan(0);
      result.reverseSearchResults.forEach((searchResult) => {
        expect(searchResult).toHaveProperty("title");
        expect(searchResult).toHaveProperty("url");
        expect(searchResult).toHaveProperty("source");
      });
    });

    it("should generate metadata", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(result.metadata).toBeTruthy();
      if (result.metadata?.width) {
        expect(result.metadata.width).toBeGreaterThan(0);
      }
      if (result.metadata?.height) {
        expect(result.metadata.height).toBeGreaterThan(0);
      }
    });

    it("should generate summary based on status", async () => {
      const result = await analyzeImage({
        imageUrl: "https://example.com/image.jpg",
      });

      expect(result.summary).toBeTruthy();
      expect(result.summary.length).toBeGreaterThan(0);
    });
  });

  describe("isValidImageUrl", () => {
    it("should validate correct image URLs", () => {
      expect(isValidImageUrl("https://example.com/image.jpg")).toBe(true);
      expect(isValidImageUrl("https://example.com/photo.png")).toBe(true);
      expect(isValidImageUrl("https://example.com/picture.gif")).toBe(true);
      expect(isValidImageUrl("https://example.com/image.webp")).toBe(true);
    });

    it("should reject invalid URLs", () => {
      expect(isValidImageUrl("not-a-url")).toBe(false);
      expect(isValidImageUrl("https://example.com/document.pdf")).toBe(false);
      expect(isValidImageUrl("https://example.com/video.mp4")).toBe(false);
    });

    it("should be case-insensitive", () => {
      expect(isValidImageUrl("https://example.com/image.JPG")).toBe(true);
      expect(isValidImageUrl("https://example.com/image.PNG")).toBe(true);
    });
  });

  describe("extractImageInfo", () => {
    it("should extract filename and domain", () => {
      const result = extractImageInfo("https://example.com/path/to/image.jpg");
      expect(result.filename).toBe("image.jpg");
      expect(result.domain).toBe("example.com");
    });

    it("should handle URLs without extension", () => {
      const result = extractImageInfo("https://example.com/path/to/image");
      expect(result.filename).toBe("image");
      expect(result.domain).toBe("example.com");
    });

    it("should handle invalid URLs gracefully", () => {
      const result = extractImageInfo("not-a-url");
      expect(result.filename).toBe("unknown");
      expect(result.domain).toBe("unknown");
    });
  });

  describe("detectAIGeneration", () => {
    it("should detect AI generation with multiple indicators", () => {
      const redFlags = [
        {
          type: "watermark" as const,
          severity: "high" as const,
          description: "Detected watermark",
          confidence: 90,
        },
        {
          type: "artifact" as const,
          severity: "high" as const,
          description: "Detected artifact",
          confidence: 85,
        },
      ];

      expect(detectAIGeneration(redFlags)).toBe(true);
    });

    it("should not detect AI generation with single indicator", () => {
      const redFlags = [
        {
          type: "lighting" as const,
          severity: "medium" as const,
          description: "Lighting issue",
          confidence: 60,
        },
      ];

      expect(detectAIGeneration(redFlags)).toBe(false);
    });

    it("should handle empty red flags", () => {
      expect(detectAIGeneration([])).toBe(false);
    });
  });

  describe("calculateRiskScore", () => {
    it("should calculate risk score based on red flags", () => {
      const redFlags = [
        {
          type: "lighting" as const,
          severity: "high" as const,
          description: "Lighting issue",
          confidence: 80,
        },
        {
          type: "artifact" as const,
          severity: "medium" as const,
          description: "Artifact detected",
          confidence: 70,
        },
      ];

      const score = calculateRiskScore(redFlags);
      expect(score).toBeGreaterThan(0);
      expect(score).toBeLessThanOrEqual(100);
    });

    it("should return 0 for empty red flags", () => {
      expect(calculateRiskScore([])).toBe(0);
    });

    it("should prioritize high severity flags", () => {
      const highSeverityFlags = [
        {
          type: "watermark" as const,
          severity: "high" as const,
          description: "Watermark",
          confidence: 90,
        },
      ];

      const lowSeverityFlags = [
        {
          type: "metadata" as const,
          severity: "low" as const,
          description: "Metadata",
          confidence: 90,
        },
      ];

      const highScore = calculateRiskScore(highSeverityFlags);
      const lowScore = calculateRiskScore(lowSeverityFlags);

      expect(highScore).toBeGreaterThan(lowScore);
    });
  });

  describe("Deterministic Analysis", () => {
    it("should produce consistent results for same URL", async () => {
      const url = "https://example.com/test-image.jpg";
      const result1 = await analyzeImage({ imageUrl: url });
      const result2 = await analyzeImage({ imageUrl: url });

      expect(result1.confidence).toBe(result2.confidence);
      expect(result1.status).toBe(result2.status);
      expect(result1.redFlags.length).toBe(result2.redFlags.length);
    });

    it("should vary results for different URLs", async () => {
      const result1 = await analyzeImage({ imageUrl: "https://example.com/image1.jpg" });
      const result2 = await analyzeImage({ imageUrl: "https://example.com/image2.jpg" });

      // Results may differ based on URL seed
      expect(result1.id).not.toBe(result2.id);
    });
  });

  describe("Error Handling", () => {
    it("should handle analysis of empty URL", async () => {
      const result = await analyzeImage({ imageUrl: "" });
      expect(result).toHaveProperty("status");
      expect(result).toHaveProperty("confidence");
    });

    it("should handle very long URLs", async () => {
      const longUrl = "https://example.com/" + "a".repeat(1000) + ".jpg";
      const result = await analyzeImage({ imageUrl: longUrl });
      expect(result).toHaveProperty("id");
      expect(result).toHaveProperty("confidence");
    });
  });
});
