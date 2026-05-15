import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

interface FakeFeed {
  id: string;
  title: string;
  description: string;
  status: "fake" | "verified";
}

const SAMPLE_FEED: FakeFeed[] = [
  {
    id: "1",
    title: "Satellite Image of Destroyed Building",
    description: "Verified authentic • Reuters",
    status: "verified",
  },
  {
    id: "2",
    title: "Military Equipment Deployment",
    description: "AI-generated • detected by reverse search",
    status: "fake",
  },
  {
    id: "3",
    title: "Humanitarian Crisis Coverage",
    description: "Verified authentic • Associated Press",
    status: "verified",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();

  return (
    <ScreenContainer className="px-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6">

          {/* ── Header ── */}
          <View className="flex-row items-center justify-between pt-2">
            <View className="flex-row items-center gap-2">
              <View className="w-9 h-9 rounded-xl bg-primary items-center justify-center">
                <Text style={{ fontSize: 18 }}>👁️</Text>
              </View>
              <View>
                <Text className="text-2xl font-bold text-foreground tracking-tight">VerifEye</Text>
                <Text className="text-xs text-muted" style={{ marginTop: -2 }}>Detect scams & misinformation</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => router.push("../settings")}
              className="w-9 h-9 rounded-full bg-surface border border-border items-center justify-center"
            >
              <Text style={{ fontSize: 17 }}>⚙️</Text>
            </TouchableOpacity>
          </View>

          {/* ── Hero CTA ── */}
          <TouchableOpacity
            onPress={() => router.push("../verify")}
            activeOpacity={0.85}
            className="bg-primary rounded-3xl p-6 overflow-hidden"
          >
            <View className="flex-row items-start gap-4">
              <View className="w-14 h-14 rounded-2xl bg-white/20 items-center justify-center">
                <Text style={{ fontSize: 28 }}>🕵️‍♂️</Text>
              </View>
              <View className="flex-1">
                <Text className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-1">Stay Safe</Text>
                <Text className="text-xl font-bold text-white mb-1">Detect Scams & Fakes</Text>
                <Text className="text-sm text-white/75">AI-powered image & news analysis</Text>
              </View>
            </View>
            <View className="mt-4 self-start bg-white/20 rounded-full px-4 py-1.5">
              <Text className="text-xs font-semibold text-white">Analyze now →</Text>
            </View>
          </TouchableOpacity>

          {/* ── Recent Verifications ── */}
          <View className="gap-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-base font-bold text-foreground">Recent Verifications</Text>
              <TouchableOpacity onPress={() => router.push("../trending")}>
                <Text className="text-sm text-primary font-semibold">View All →</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={SAMPLE_FEED}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  activeOpacity={0.7}
                  className="flex-row items-center rounded-2xl bg-surface border border-border mb-3 overflow-hidden"
                >
                  {/* left accent bar */}
                  <View
                    className={`w-1 self-stretch ${item.status === "verified" ? "bg-success" : "bg-error"}`}
                  />
                  <View className="flex-row items-center gap-3 flex-1 p-4">
                    <View
                      className={`w-9 h-9 rounded-xl items-center justify-center ${
                        item.status === "verified" ? "bg-green-100" : "bg-red-100"
                      }`}
                    >
                      <Text style={{ fontSize: 18 }}>{item.status === "verified" ? "✅" : "⚠️"}</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="font-semibold text-foreground text-sm" numberOfLines={1}>{item.title}</Text>
                      <Text className="text-xs text-muted mt-0.5">{item.description}</Text>
                    </View>
                    <Text className="text-muted text-lg">›</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>

          {/* ── Quick Links ── */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => router.push("../map")}
              activeOpacity={0.75}
              className="flex-1 bg-surface rounded-2xl p-4 border border-border items-center gap-2"
            >
              <View className="w-11 h-11 bg-blue-100 rounded-xl items-center justify-center">
                <Text style={{ fontSize: 22 }}>🗺️</Text>
              </View>
              <Text className="font-semibold text-foreground text-sm text-center">Scam & Fake Map</Text>
              <Text className="text-xs text-muted text-center leading-relaxed">Global hotspots of fraud</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("../report")}
              activeOpacity={0.75}
              className="flex-1 bg-surface rounded-2xl p-4 border border-border items-center gap-2"
            >
              <View className="w-11 h-11 bg-orange-100 rounded-xl items-center justify-center">
                <Text style={{ fontSize: 22 }}>📝</Text>
              </View>
              <Text className="font-semibold text-foreground text-sm text-center">Report Fake</Text>
              <Text className="text-xs text-muted text-center leading-relaxed">Help identify misinformation</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
