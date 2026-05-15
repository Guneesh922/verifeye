import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { analyses, communityReports, trendingFakes } from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";

export const verificationRouter = router({
  analyzeImage: publicProcedure
    .input(z.object({ imageUrl: z.string().url() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      // In a real app, we would call an AI service here.
      // For this task, we'll simulate the result.
      const confidence = Math.floor(Math.random() * 100);
      const status = confidence > 70 ? "verified" : confidence > 40 ? "uncertain" : "fake";

      const result = {
        imageUrl: input.imageUrl,
        status,
        confidence,
        summary: `Simulated analysis for ${input.imageUrl}. Result: ${status}.`,
        redFlags: JSON.stringify([
          { type: "lighting", severity: "medium", description: "Slight lighting inconsistency", confidence: 60 }
        ]),
        metadata: JSON.stringify({ width: 1024, height: 768 }),
      };

      if (db) {
        await db.insert(analyses).values(result);
      }

      return result;
    }),

  getTrendingFakes: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return await db.select().from(trendingFakes).orderBy(desc(trendingFakes.timesShared)).limit(10);
  }),

  submitReport: publicProcedure
    .input(z.object({
      imageUrl: z.string().url(),
      reason: z.string().min(10),
      category: z.enum(["conflict", "scam", "fake-news", "other"])
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (db) {
        await db.insert(communityReports).values({
          ...input,
          status: "pending",
        });
      }
      return { success: true };
    }),

  getMapStats: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return { verified: 0, fake: 0, pending: 0 };

    const allAnalyses = await db.select().from(analyses);
    return {
      verified: allAnalyses.filter(a => a.status === "verified").length,
      fake: allAnalyses.filter(a => a.status === "fake").length,
      pending: allAnalyses.filter(a => a.status === "pending").length,
    };
  }),
});
