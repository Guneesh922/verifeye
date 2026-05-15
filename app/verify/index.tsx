import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Clipboard,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

export default function VerifyScreen() {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!imageUrl.trim()) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      router.push({
        pathname: "../results",
        params: { imageUrl, confidence: 78, status: "uncertain" },
      });
    }, 2000);
  };

  const handlePaste = async () => {
    try {
      const text = await Clipboard.getString();
      if (text) setImageUrl(text);
    } catch {}
  };

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <View className="gap-7">

          {/* ── Header ── */}
          <View className="gap-1 pt-2">
            <Text className="text-2xl font-bold text-foreground">Verify Content</Text>
            <Text className="text-sm text-muted">Check for AI generation, scams, or fake news</Text>
          </View>

          {/* ── Upload Zone ── */}
          <View
            className="rounded-3xl border-2 border-dashed border-border items-center justify-center py-10 bg-surface gap-4"
          >
            <View className="w-16 h-16 rounded-2xl bg-primary/10 items-center justify-center">
              <Text style={{ fontSize: 32 }}>📁</Text>
            </View>
            <View className="items-center gap-1">
              <Text className="text-base font-semibold text-foreground">Drop an image here</Text>
              <Text className="text-xs text-muted">or choose an option below</Text>
            </View>
            <View className="flex-row gap-3 mt-2">
              <TouchableOpacity
                activeOpacity={0.8}
                className="flex-row items-center gap-2 bg-primary rounded-xl px-5 py-3"
              >
                <Text style={{ fontSize: 18 }}>📷</Text>
                <Text className="text-sm font-semibold text-white">Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                className="flex-row items-center gap-2 bg-surface border border-border rounded-xl px-5 py-3"
              >
                <Text style={{ fontSize: 18 }}>🖼️</Text>
                <Text className="text-sm font-semibold text-foreground">Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Divider ── */}
          <View className="flex-row items-center gap-3">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-xs text-muted font-medium">or paste a URL</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* ── URL Input ── */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Image URL</Text>
            <View className="flex-row items-center bg-surface border border-border rounded-2xl overflow-hidden">
              <TextInput
                placeholder="https://example.com/image.jpg"
                placeholderTextColor="#94A3B8"
                value={imageUrl}
                onChangeText={setImageUrl}
                className="flex-1 p-4 text-foreground"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
              />
              <TouchableOpacity
                onPress={handlePaste}
                className="px-4 py-4 border-l border-border"
              >
                <Text className="text-xs font-semibold text-primary">Paste</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* ── Analyse Button ── */}
          <TouchableOpacity
            onPress={handleAnalyze}
            disabled={!imageUrl.trim() || isAnalyzing}
            activeOpacity={0.85}
            className={`rounded-2xl py-5 items-center ${
              imageUrl.trim() && !isAnalyzing ? "bg-primary" : "bg-border"
            }`}
          >
            {isAnalyzing ? (
              <View className="flex-row items-center gap-3">
                <ActivityIndicator color="#fff" size="small" />
                <Text className="text-base font-semibold text-white">Analysing image…</Text>
              </View>
            ) : (
              <Text className={`text-base font-bold ${imageUrl.trim() ? "text-white" : "text-muted"}`}>
                Analyse Image
              </Text>
            )}
          </TouchableOpacity>

          {/* ── Tips Card ── */}
          <View className="bg-surface rounded-2xl p-5 border border-border gap-3">
            <View className="flex-row items-center gap-2">
              <Text style={{ fontSize: 16 }}>💡</Text>
              <Text className="font-bold text-foreground text-sm">Verification Tips</Text>
            </View>
            {[
              "AI: Check for inconsistent lighting and shadows",
              "Scams: Be wary of 'too good to be true' offers",
              "Fake News: Verify the source domain and date",
              "Cross-reference using reverse image search",
            ].map((tip, i) => (
              <View key={i} className="flex-row items-start gap-2">
                <View className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <Text className="text-xs text-muted flex-1 leading-relaxed">{tip}</Text>
              </View>
            ))}
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
