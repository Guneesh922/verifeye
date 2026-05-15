import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

interface TrendingFake {
  id: string;
  title: string;
  source: string;
  timesShared: number;
  status: string;
  statusIcon: string;
}

const TRENDING_FAKES: TrendingFake[] = [
  {
    id: "1",
    title: "USS Abraham Lincoln Sunk",
    source: "PolitiFact",
    timesShared: 125000,
    status: "Debunked",
    statusIcon: "🚫",
  },
  {
    id: "2",
    title: "Captured Soldiers Photo",
    source: "AFP Fact Check",
    timesShared: 89000,
    status: "AI-Generated",
    statusIcon: "🤖",
  },
  {
    id: "3",
    title: "Crypto Giveaway Scam",
    source: "Chainabuse",
    timesShared: 156000,
    status: "Scam Detected",
    statusIcon: "💸",
  },
];

const MAX_SHARES = Math.max(...TRENDING_FAKES.map((f) => f.timesShared));
const SORT_OPTIONS = ["Date", "Category", "Impact"];

export default function TrendingScreen() {
  const router = useRouter();
  const [activeSort, setActiveSort] = useState("Impact");

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View className="gap-5">

          {/* Header */}
          <View className="gap-1 pt-2">
            <Text className="text-2xl font-bold text-foreground">Trending Fakes</Text>
            <Text className="text-sm text-muted">Recently debunked viral images</Text>
          </View>

          {/* Sort chips */}
          <View className="flex-row gap-2">
            {SORT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt}
                onPress={() => setActiveSort(opt)}
                className={`rounded-full px-4 py-2 border ${
                  activeSort === opt
                    ? "bg-primary border-primary"
                    : "bg-surface border-border"
                }`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    activeSort === opt ? "text-white" : "text-foreground"
                  }`}
                >
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Fake list */}
          <FlatList
            data={TRENDING_FAKES}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => {
              const pct = Math.round((item.timesShared / MAX_SHARES) * 100);
              return (
                <TouchableOpacity
                  activeOpacity={0.75}
                  className="bg-surface rounded-2xl border border-border mb-3 overflow-hidden"
                >
                  <View className="p-4 gap-3">
                    {/* Title + badge */}
                    <View className="flex-row items-start justify-between gap-2">
                      <Text className="font-semibold text-foreground text-sm flex-1" numberOfLines={2}>
                        {item.title}
                      </Text>
                      <View className="flex-row items-center gap-1 bg-red-100 rounded-full px-3 py-1 ml-1 flex-shrink-0">
                        <Text style={{ fontSize: 12 }}>{item.statusIcon}</Text>
                        <Text className="text-xs font-semibold text-red-700">{item.status}</Text>
                      </View>
                    </View>

                    {/* Viral meter */}
                    <View className="gap-1">
                      <View className="flex-row items-center justify-between">
                        <Text className="text-xs text-muted">Viral reach</Text>
                        <Text className="text-xs font-semibold text-red-600">
                          {item.timesShared.toLocaleString()} shares
                        </Text>
                      </View>
                      <View className="bg-border rounded-full h-2 overflow-hidden">
                        <View
                          style={{ width: `${pct}%` }}
                          className="h-full bg-error rounded-full"
                        />
                      </View>
                    </View>

                    {/* Source */}
                    <Text className="text-xs text-muted">Fact-checked by: <Text className="font-semibold text-foreground">{item.source}</Text></Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
