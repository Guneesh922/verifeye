import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  icon: string;
  tips: string[];
  color: string;
  bgColor: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 1,
    title: "Welcome to VerifEye",
    description: "Identify fake viral images in conflict zones with AI-powered verification",
    icon: "👁️",
    tips: ["Verify images before sharing", "Protect against misinformation", "Support fact-checking"],
    color: "#1E40AF",
    bgColor: "#DBEAFE",
  },
  {
    id: 2,
    title: "Check Lighting & Shadows",
    description: "AI-generated images often have inconsistent lighting that doesn't match the scene",
    icon: "💡",
    tips: ["Compare shadow angles", "Check light source consistency", "Look for unnatural gradients"],
    color: "#B45309",
    bgColor: "#FEF3C7",
  },
  {
    id: 3,
    title: "Inspect Text & Signs",
    description: "AI struggles with text rendering — look for distorted or illegible text on signs",
    icon: "📝",
    tips: ["Zoom in on text", "Check for blurring or distortion", "Verify place names exist"],
    color: "#6D28D9",
    bgColor: "#EDE9FE",
  },
  {
    id: 4,
    title: "Use Reverse Search",
    description: "Find the original source and date of images using reverse image search",
    icon: "🔍",
    tips: ["Search on Google Lens", "Check TinEye for history", "Verify publication date"],
    color: "#0369A1",
    bgColor: "#E0F2FE",
  },
  {
    id: 5,
    title: "Verify Location",
    description: "Cross-reference landmarks with satellite imagery and Google Maps",
    icon: "🗺️",
    tips: ["Use Google Earth", "Check building details", "Verify geographic features"],
    color: "#065F46",
    bgColor: "#D1FAE5",
  },
  {
    id: 6,
    title: "You're Ready!",
    description: "Start verifying images and help combat misinformation",
    icon: "🚀",
    tips: ["Tap Verify Image to start", "Report suspected fakes", "Check trending fakes"],
    color: "#1E40AF",
    bgColor: "#DBEAFE",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slide = SLIDES[currentSlide];
  const isLastSlide = currentSlide === SLIDES.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      router.replace("/(tabs)");
    } else {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handleSkip = () => {
    router.replace("/(tabs)");
  };

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between" style={{ paddingBottom: 28 }}>

          {/* Top row: Skip */}
          <View className="items-end pt-2">
            {!isLastSlide && (
              <TouchableOpacity
                onPress={handleSkip}
                className="bg-surface border border-border rounded-full px-4 py-1.5"
              >
                <Text className="text-sm text-muted font-medium">Skip</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Content */}
          <View className="flex-1 items-center justify-center gap-8">
            {/* Icon circle */}
            <View
              style={{ backgroundColor: slide.bgColor, width: 120, height: 120, borderRadius: 60 }}
              className="items-center justify-center shadow-sm"
            >
              <Text style={{ fontSize: 52 }}>{slide.icon}</Text>
            </View>

            {/* Text */}
            <View className="items-center gap-3">
              <Text className="text-3xl font-bold text-foreground text-center" style={{ lineHeight: 38 }}>
                {slide.title}
              </Text>
              <Text className="text-base text-muted text-center leading-relaxed px-2">
                {slide.description}
              </Text>
            </View>

            {/* Tips — numbered chips */}
            <View className="w-full bg-surface rounded-2xl p-4 border border-border gap-3">
              {slide.tips.map((tip, index) => (
                <View key={index} className="flex-row items-center gap-3">
                  <View
                    style={{ backgroundColor: slide.color, width: 24, height: 24, borderRadius: 12 }}
                    className="items-center justify-center flex-shrink-0"
                  >
                    <Text style={{ color: "#fff", fontSize: 11, fontWeight: "700" }}>{index + 1}</Text>
                  </View>
                  <Text className="text-sm text-foreground flex-1">{tip}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Progress & Navigation */}
          <View className="gap-5">
            {/* Dot progress */}
            <View className="flex-row justify-center gap-2">
              {SLIDES.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setCurrentSlide(index)}
                  style={{
                    width: index === currentSlide ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: index === currentSlide ? slide.color : "#CBD5E1",
                  }}
                />
              ))}
            </View>

            {/* Buttons */}
            <View className="flex-row gap-3">
              {currentSlide > 0 && (
                <TouchableOpacity
                  onPress={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                  className="flex-1 rounded-2xl py-4 items-center bg-surface border border-border"
                >
                  <Text className="font-semibold text-foreground">← Back</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={handleNext}
                style={{ backgroundColor: slide.color }}
                className="flex-1 rounded-2xl py-4 items-center"
              >
                <Text className="font-semibold text-white">
                  {isLastSlide ? "Get Started 🚀" : "Next →"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Slide counter */}
            <Text className="text-xs text-muted text-center">
              {currentSlide + 1} / {SLIDES.length}
            </Text>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
