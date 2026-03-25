import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

export default function ReportScreen() {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState("");
  const [reason, setReason] = useState("");
  const [region, setRegion] = useState("Other");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const MAX_REASON = 500;

  const handleSubmit = async () => {
    if (!imageUrl.trim() || !reason.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setImageUrl("");
      setReason("");
      setTimeout(() => {
        setShowSuccess(false);
        router.back();
      }, 2500);
    }, 1500);
  };

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6">

          {/* Success banner */}
          {showSuccess && (
            <View className="bg-green-500 rounded-2xl p-4 flex-row items-center gap-3">
              <Text style={{ fontSize: 20 }}>✅</Text>
              <View className="flex-1">
                <Text className="text-white font-bold text-sm">Report submitted!</Text>
                <Text className="text-white/80 text-xs mt-0.5">Our team will review it shortly.</Text>
              </View>
            </View>
          )}

          {/* Header */}
          <View className="gap-1 pt-2">
            <Text className="text-2xl font-bold text-foreground">Report Fake Image</Text>
            <Text className="text-sm text-muted">Help us identify and track misinformation</Text>
          </View>

          {/* Image URL */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Image URL</Text>
            <TextInput
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#94A3B8"
              value={imageUrl}
              onChangeText={setImageUrl}
              className="bg-surface border border-border rounded-2xl p-4 text-foreground"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />
            {/* Inline preview hint */}
            {imageUrl.trim().startsWith("http") && (
              <View className="bg-surface rounded-xl px-4 py-2 border border-border flex-row items-center gap-2">
                <Text style={{ fontSize: 14 }}>🔗</Text>
                <Text className="text-xs text-primary flex-1" numberOfLines={1}>{imageUrl}</Text>
              </View>
            )}
          </View>

          {/* Conflict Zone */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Conflict Zone</Text>
            <View className="flex-row gap-2 flex-wrap">
              {["Ukraine", "Gaza", "Middle East", "Other"].map((r) => (
                <TouchableOpacity
                  key={r}
                  onPress={() => setRegion(r)}
                  className={`rounded-full px-4 py-2 border ${
                    region === r ? "bg-primary border-primary" : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      region === r ? "text-white" : "text-foreground"
                    }`}
                  >
                    {r}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Reason */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Why is this fake?</Text>
            <TextInput
              placeholder="Describe why you believe this image is fake…"
              placeholderTextColor="#94A3B8"
              value={reason}
              onChangeText={(t) => setReason(t.slice(0, MAX_REASON))}
              multiline
              numberOfLines={5}
              className="bg-surface border border-border rounded-2xl p-4 text-foreground"
              textAlignVertical="top"
              style={{ minHeight: 120 }}
            />
            <Text className={`text-xs text-right ${reason.length >= MAX_REASON ? "text-error" : "text-muted"}`}>
              {reason.length}/{MAX_REASON}
            </Text>
          </View>

          {/* Submit */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!imageUrl.trim() || !reason.trim() || isSubmitting}
            activeOpacity={0.85}
            className={`rounded-2xl py-5 items-center ${
              imageUrl.trim() && reason.trim() && !isSubmitting ? "bg-primary" : "bg-border"
            }`}
          >
            {isSubmitting ? (
              <View className="flex-row items-center gap-3">
                <ActivityIndicator color="#fff" size="small" />
                <Text className="text-base font-bold text-white">Submitting…</Text>
              </View>
            ) : (
              <Text className={`text-base font-bold ${imageUrl.trim() && reason.trim() ? "text-white" : "text-muted"}`}>
                Submit Report
              </Text>
            )}
          </TouchableOpacity>

          {/* Info box */}
          <View className="rounded-2xl border-l-4 border-primary bg-blue-50 p-4 border border-blue-100">
            <View className="flex-row items-center gap-2 mb-2">
              <Text style={{ fontSize: 14 }}>ℹ️</Text>
              <Text className="text-xs font-bold text-blue-900">How Your Report Helps</Text>
            </View>
            <Text className="text-xs text-blue-800 leading-relaxed">
              Your reports help our team identify misinformation. All reports are reviewed by experts before being added to our database.
            </Text>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
