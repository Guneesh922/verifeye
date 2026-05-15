import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const analyses = mysqlTable("analyses", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  imageUrl: text("imageUrl").notNull(),
  status: mysqlEnum("status", ["verified", "fake", "uncertain", "pending"]).default("pending").notNull(),
  confidence: int("confidence").notNull(),
  summary: text("summary"),
  redFlags: text("redFlags"), // JSON string
  metadata: text("metadata"), // JSON string
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const communityReports = mysqlTable("community_reports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  imageUrl: text("imageUrl").notNull(),
  reason: text("reason").notNull(),
  category: mysqlEnum("category", ["conflict", "scam", "fake-news", "other"]).default("other").notNull(),
  status: mysqlEnum("status", ["pending", "reviewed", "approved", "rejected"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const trendingFakes = mysqlTable("trending_fakes", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: text("imageUrl").notNull(),
  sourceUrl: text("sourceUrl"),
  category: mysqlEnum("category", ["conflict", "scam", "fake-news", "other"]).default("other").notNull(),
  timesShared: int("timesShared").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Analysis = typeof analyses.$inferSelect;
export type InsertAnalysis = typeof analyses.$inferInsert;
export type CommunityReport = typeof communityReports.$inferSelect;
export type InsertCommunityReport = typeof communityReports.$inferInsert;
export type TrendingFake = typeof trendingFakes.$inferSelect;
export type InsertTrendingFake = typeof trendingFakes.$inferInsert;
