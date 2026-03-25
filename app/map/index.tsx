import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

const REGIONS = ["All", "Ukraine", "Gaza", "Middle East", "Other"];
const MAP_DOTS = [
  { x: 25, y: 35, verified: true },
  { x: 42, y: 28, verified: false },
  { x: 60, y: 45, verified: true },
  { x: 30, y: 55, verified: false },
  { x: 70, y: 30, verified: true },
  { x: 50, y: 60, verified: false },
  { x: 15, y: 48, verified: true },
  { x: 80, y: 55, verified: true },
  { x: 64, y: 15, verified: false },
  { x: 38, y: 70, verified: true },
];

export default function MapScreen() {
  const router = useRouter();
  const [activeRegion, setActiveRegion] = useState("All");

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6">

          {/* Header */}
          <View className="gap-1 pt-2">
            <Text className="text-2xl font-bold text-foreground">Conflict Map</Text>
            <Text className="text-sm text-muted">Verified vs. unverified reports by location</Text>
          </View>

          {/* Map visual placeholder */}
          <View
            className="rounded-3xl overflow-hidden border border-border bg-surface"
            style={{ height: 220 }}
          >
            {/* Grid lines */}
            <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
              {[20, 40, 60, 80].map((y) => (
                <View
                  key={y}
                  style={{
                    position: "absolute",
                    top: `${y}%`,
                    left: 0,
                    right: 0,
                    height: 1,
                    backgroundColor: "rgba(100,116,139,0.12)",
                  }}
                />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <View
                  key={x}
                  style={{
                    position: "absolute",
                    left: `${x}%`,
                    top: 0,
                    bottom: 0,
                    width: 1,
                    backgroundColor: "rgba(100,116,139,0.12)",
                  }}
                />
              ))}
            </View>

            {/* Dots */}
            {MAP_DOTS.map((dot, i) => (
              <View
                key={i}
                style={{
                  position: "absolute",
                  left: `${dot.x}%`,
                  top: `${dot.y}%`,
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: dot.verified ? "#16A34A" : "#DC2626",
                  borderWidth: 2,
                  borderColor: "#fff",
                  shadowOpacity: 0.2,
                  shadowRadius: 3,
                }}
              />
            ))}

            {/* Legend */}
            <View
              className="absolute bottom-3 right-3 bg-white/90 rounded-xl px-3 py-2 gap-1.5"
              style={{ borderWidth: 1, borderColor: "rgba(100,116,139,0.2)" }}
            >
              <View className="flex-row items-center gap-2">
                <View className="w-3 h-3 rounded-full bg-success" />
                <Text style={{ fontSize: 10, color: "#374151" }}>Verified</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-3 h-3 rounded-full bg-error" />
                <Text style={{ fontSize: 10, color: "#374151" }}>Suspected Fake</Text>
              </View>
            </View>

            {/* Label */}
            <View className="absolute top-3 left-3">
              <Text style={{ fontSize: 10, color: "#64748B", fontWeight: "600" }}>⚡ LIVE DATA</Text>
            </View>
          </View>

          {/* Filter chips */}
          <View className="gap-2">
            <Text className="text-sm font-bold text-foreground">Filter by Region</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-2">
                {REGIONS.map((region) => (
                  <TouchableOpacity
                    key={region}
                    onPress={() => setActiveRegion(region)}
                    className={`rounded-full px-4 py-2 border ${
                      activeRegion === region
                        ? "bg-primary border-primary"
                        : "bg-surface border-border"
                    }`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        activeRegion === region ? "text-white" : "text-foreground"
                      }`}
                    >
                      {region}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Stats */}
          <View className="gap-2">
            <Text className="text-sm font-bold text-foreground">Statistics</Text>
            <View className="flex-row gap-3">
              <View className="flex-1 rounded-2xl p-4 border border-green-200 bg-green-50 gap-1">
                <Text style={{ fontSize: 20 }}>✅</Text>
                <Text className="text-2xl font-bold text-green-700">245</Text>
                <Text className="text-xs text-green-600">Verified Images</Text>
              </View>
              <View className="flex-1 rounded-2xl p-4 border border-red-200 bg-red-50 gap-1">
                <Text style={{ fontSize: 20 }}>🚫</Text>
                <Text className="text-2xl font-bold text-red-700">89</Text>
                <Text className="text-xs text-red-600">Suspected Fakes</Text>
              </View>
              <View className="flex-1 rounded-2xl p-4 border border-yellow-200 bg-yellow-50 gap-1">
                <Text style={{ fontSize: 20 }}>🕐</Text>
                <Text className="text-2xl font-bold text-yellow-700">34</Text>
                <Text className="text-xs text-yellow-600">Pending Review</Text>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
