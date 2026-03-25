import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { HistoryEntry, AnalysisResult } from "@/types";

const STORAGE_KEY = "verifeye_verification_history";

export function useVerificationHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load history from storage on mount
  useEffect(() => {
    loadHistory();
  }, []);

  /**
   * Load verification history from AsyncStorage
   */
  async function loadHistory() {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
      }
    } catch (error) {
      console.error("Failed to load verification history:", error);
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * Add a new verification result to history
   */
  async function addToHistory(imageUrl: string, analysisResult: AnalysisResult) {
    try {
      const newEntry: HistoryEntry = {
        id: `history-${Date.now()}`,
        imageUrl,
        analysisResult,
        savedAt: Date.now(),
      };

      const updated = [newEntry, ...history];
      setHistory(updated);

      // Persist to storage
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save verification to history:", error);
    }
  }

  /**
   * Remove a specific entry from history
   */
  async function removeFromHistory(entryId: string) {
    try {
      const updated = history.filter((entry) => entry.id !== entryId);
      setHistory(updated);

      // Persist to storage
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to remove verification from history:", error);
    }
  }

  /**
   * Clear all history
   */
  async function clearHistory() {
    try {
      setHistory([]);
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear verification history:", error);
    }
  }

  /**
   * Get statistics about verification history
   */
  function getStatistics() {
    const total = history.length;
    const verified = history.filter((h) => h.analysisResult.status === "verified").length;
    const fake = history.filter((h) => h.analysisResult.status === "fake").length;
    const uncertain = history.filter((h) => h.analysisResult.status === "uncertain").length;

    const avgConfidence =
      total > 0
        ? Math.round(
            history.reduce((sum, h) => sum + h.analysisResult.confidence, 0) / total
          )
        : 0;

    return {
      total,
      verified,
      fake,
      uncertain,
      avgConfidence,
    };
  }

  /**
   * Search history by image URL
   */
  function searchHistory(query: string): HistoryEntry[] {
    return history.filter((entry) =>
      entry.imageUrl.toLowerCase().includes(query.toLowerCase())
    );
  }

  /**
   * Get recent verifications (last N entries)
   */
  function getRecent(limit: number = 10): HistoryEntry[] {
    return history.slice(0, limit);
  }

  return {
    history,
    isLoading,
    addToHistory,
    removeFromHistory,
    clearHistory,
    getStatistics,
    searchHistory,
    getRecent,
    reload: loadHistory,
  };
}
