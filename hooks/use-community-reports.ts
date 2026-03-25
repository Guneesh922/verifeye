import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommunityReport, ConflictZone, ImageCategory } from "@/types";

const STORAGE_KEY = "verifeye_community_reports";

export function useCommunityReports() {
  const [reports, setReports] = useState<CommunityReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load reports from storage on mount
  useEffect(() => {
    loadReports();
  }, []);

  /**
   * Load community reports from AsyncStorage
   */
  async function loadReports() {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setReports(parsed);
      }
    } catch (error) {
      console.error("Failed to load community reports:", error);
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * Submit a new community report
   */
  async function submitReport(
    imageUrl: string,
    reason: string,
    conflictZone: ConflictZone,
    category: ImageCategory,
    sourceUrl?: string
  ): Promise<CommunityReport> {
    try {
      const newReport: CommunityReport = {
        id: `report-${Date.now()}`,
        imageUrl,
        reason,
        conflictZone,
        category,
        sourceUrl,
        submittedAt: Date.now(),
        status: "pending",
      };

      const updated = [newReport, ...reports];
      setReports(updated);

      // Persist to storage
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return newReport;
    } catch (error) {
      console.error("Failed to submit report:", error);
      throw error;
    }
  }

  /**
   * Update report status
   */
  async function updateReportStatus(
    reportId: string,
    status: "pending" | "reviewed" | "approved" | "rejected"
  ) {
    try {
      const updated = reports.map((report) =>
        report.id === reportId ? { ...report, status } : report
      );
      setReports(updated);

      // Persist to storage
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to update report status:", error);
    }
  }

  /**
   * Delete a report
   */
  async function deleteReport(reportId: string) {
    try {
      const updated = reports.filter((report) => report.id !== reportId);
      setReports(updated);

      // Persist to storage
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to delete report:", error);
    }
  }

  /**
   * Get reports by conflict zone
   */
  function getReportsByZone(zone: ConflictZone): CommunityReport[] {
    return reports.filter((report) => report.conflictZone === zone);
  }

  /**
   * Get reports by category
   */
  function getReportsByCategory(category: ImageCategory): CommunityReport[] {
    return reports.filter((report) => report.category === category);
  }

  /**
   * Get reports by status
   */
  function getReportsByStatus(status: "pending" | "reviewed" | "approved" | "rejected") {
    return reports.filter((report) => report.status === status);
  }

  /**
   * Get statistics about community reports
   */
  function getStatistics() {
    return {
      total: reports.length,
      pending: reports.filter((r) => r.status === "pending").length,
      reviewed: reports.filter((r) => r.status === "reviewed").length,
      approved: reports.filter((r) => r.status === "approved").length,
      rejected: reports.filter((r) => r.status === "rejected").length,
    };
  }

  /**
   * Get trending reports (most reported images)
   */
  function getTrendingReports(limit: number = 10): Array<CommunityReport & { count: number }> {
    const grouped = new Map<string, CommunityReport[]>();

    reports.forEach((report) => {
      if (!grouped.has(report.imageUrl)) {
        grouped.set(report.imageUrl, []);
      }
      grouped.get(report.imageUrl)!.push(report);
    });

    return Array.from(grouped.entries())
      .map(([, items]) => ({
        ...items[0],
        count: items.length,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  /**
   * Search reports by reason
   */
  function searchReports(query: string): CommunityReport[] {
    return reports.filter(
      (report) =>
        report.reason.toLowerCase().includes(query.toLowerCase()) ||
        report.imageUrl.toLowerCase().includes(query.toLowerCase())
    );
  }

  /**
   * Get recent reports
   */
  function getRecent(limit: number = 10): CommunityReport[] {
    return reports.slice(0, limit);
  }

  return {
    reports,
    isLoading,
    submitReport,
    updateReportStatus,
    deleteReport,
    getReportsByZone,
    getReportsByCategory,
    getReportsByStatus,
    getStatistics,
    getTrendingReports,
    searchReports,
    getRecent,
    reload: loadReports,
  };
}
