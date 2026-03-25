import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

export default function ResultsScreen() {
  const router = useRouter();
  const { imageUrl, confidence, status } = useLocalSearchParams();

  const confidenceNum = parseInt(confidence as string) || 0;
  const statusStr = (status as string) || "uncertain";

  const statusMeta = {
    verified: {
      icon: "✅",
      label: "Verified Authentic",
      accent: "#16A34A",
      lightBg: "#F0FDF4",
      badgeBg: "#DCFCE7",
      badgeText: "#15803D",
    },
    fake: {
      icon: "❌",
      label: "Likely Fake",
      accent: "#DC2626",
      lightBg: "#FFF5F5",
      badgeBg: "#FEE2E2",
      badgeText: "#B91C1C",
    },
    uncertain: {
      icon: "⚠️",
      label: "Uncertain",
      accent: "#EA580C",
      lightBg: "#FFF7ED",
      badgeBg: "#FFEDD5",
      badgeText: "#C2410C",
    },
  } as const;

  const meta = statusMeta[statusStr as keyof typeof statusMeta] ?? statusMeta.uncertain;

  const scoreColor =
    confidenceNum > 70 ? "#16A34A" : confidenceNum > 40 ? "#EA580C" : "#DC2626";

  const detectedIssues = [
    {
      title: "Inconsistent Lighting",
      detail: "Shadows don't match light source position",
      accent: "#DC2626",
    },
    {
      title: "Distorted Text",
      detail: "Text on signs appears blurred or unnatural",
      accent: "#EA580C",
    },
  ];

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6">

          {/* ── Header ── */}
          <View className="gap-1 pt-2">
            <Text className="text-2xl font-bold text-foreground">Analysis Results</Text>
            <Text className="text-sm text-muted">AI-powered image authenticity report</Text>
          </View>

          {/* ── Status Card ── */}
          <View
            style={{ borderLeftWidth: 4, borderLeftColor: meta.accent, backgroundColor: meta.lightBg }}
            className="rounded-2xl p-6 border border-border/40"
          >
            <View className="flex-row items-center gap-4">
              <View
                style={{ backgroundColor: meta.badgeBg, width: 56, height: 56, borderRadius: 28 }}
                className="items-center justify-center"
              >
                <Text style={{ fontSize: 28 }}>{meta.icon}</Text>
              </View>
              <View className="flex-1">
                <Text style={{ color: meta.accent }} className="text-xs font-semibold uppercase tracking-widest">
                  Verdict
                </Text>
                <Text className="text-xl font-bold text-foreground">{meta.label}</Text>
              </View>
              <View style={{ backgroundColor: meta.badgeBg }} className="rounded-full px-3 py-1">
                <Text style={{ color: meta.badgeText }} className="text-sm font-bold">
                  {confidenceNum}%
                </Text>
              </View>
            </View>
          </View>

          {/* ── Confidence Bar ── */}
          <View className="gap-3">
            <View className="flex-row justify-between items-center">
              <Text className="text-sm font-bold text-foreground">Authenticity Score</Text>
              <Text style={{ color: scoreColor }} className="text-sm font-bold">{confidenceNum}%</Text>
            </View>
            <View className="bg-surface rounded-full h-4 overflow-hidden border border-border">
              <View
                style={{ width: `${confidenceNum}%`, backgroundColor: scoreColor, borderRadius: 8 }}
                className="h-full"
              />
            </View>
            <View className="flex-row justify-between">
              <Text className="text-xs text-muted">Fake</Text>
              <Text className="text-xs text-muted">Uncertain</Text>
              <Text className="text-xs text-muted">Authentic</Text>
            </View>
          </View>

          {/* ── Detected Issues ── */}
          <View className="gap-3">
            <Text className="text-base font-bold text-foreground">Detected Issues</Text>
            <View className="gap-2">
              {detectedIssues.map((issue, i) => (
                <View
                  key={i}
                  style={{ borderLeftWidth: 3, borderLeftColor: issue.accent }}
                  className="bg-surface rounded-xl p-4 border border-border"
                >
                  <Text className="font-semibold text-foreground text-sm">{issue.title}</Text>
                  <Text className="text-xs text-muted mt-1">{issue.detail}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* ── Similar Images ── */}
          <View className="gap-3">
            <Text className="text-base font-bold text-foreground">Similar Images Found</Text>
            <TouchableOpacity
              className="bg-surface rounded-xl p-4 border border-border flex-row items-center justify-between"
              activeOpacity={0.7}
            >
              <View>
                <Text className="font-semibold text-foreground text-sm">Reuters — March 2024</Text>
                <Text className="text-xs text-primary mt-1">View source →</Text>
              </View>
              <Text className="text-muted text-lg">›</Text>
            </TouchableOpacity>
          </View>

          {/* ── Actions ── */}
          <View className="gap-3 mt-2">
            <TouchableOpacity
              className="bg-primary rounded-2xl py-4 items-center"
              activeOpacity={0.85}
            >
              <Text className="text-base font-bold text-white">📤  Share Results</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.back()}
              className="items-center py-2"
              activeOpacity={0.7}
            >
              <Text className="text-sm font-semibold text-muted">← Back to Verify</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
