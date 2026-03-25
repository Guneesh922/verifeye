import { ScrollView, Text, View, TouchableOpacity, Switch } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColorScheme } from "@/hooks/use-color-scheme";

interface RowProps {
  label: string;
  detail?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  last?: boolean;
  destructive?: boolean;
}

function Row({ label, detail, right, onPress, last, destructive }: RowProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={onPress ? 0.6 : 1}
      className={`flex-row items-center px-4 py-3.5 ${!last ? "border-b border-border" : ""}`}
    >
      <View className="flex-1">
        <Text className={`text-sm font-medium ${destructive ? "text-error" : "text-foreground"}`}>
          {label}
        </Text>
        {detail && <Text className="text-xs text-muted mt-0.5">{detail}</Text>}
      </View>
      {right ? right : onPress ? <Text className="text-muted text-base">›</Text> : null}
    </TouchableOpacity>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-1.5">
      <Text className="text-xs font-semibold text-muted uppercase tracking-widest px-1">{title}</Text>
      <View className="bg-surface rounded-2xl border border-border overflow-hidden">
        {children}
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [notifications, setNotifications] = useState(true);
  const [autoVerify, setAutoVerify] = useState(false);
  const [darkMode, setDarkMode] = useState(colorScheme === "dark");

  return (
    <ScreenContainer className="px-5">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View className="gap-6">

          {/* Header */}
          <View className="gap-1 pt-2 flex-row items-center justify-between">
            <View>
              <Text className="text-2xl font-bold text-foreground">Settings</Text>
              <Text className="text-sm text-muted">Preferences & account</Text>
            </View>
            <View className="w-11 h-11 rounded-full bg-primary/10 items-center justify-center">
              <Text style={{ fontSize: 22 }}>⚙️</Text>
            </View>
          </View>

          {/* Notifications */}
          <Section title="Notifications">
            <Row
              label="Fake Alert Notifications"
              detail="Get notified about trending fakes"
              right={<Switch value={notifications} onValueChange={setNotifications} />}
              last
            />
          </Section>

          {/* Verification */}
          <Section title="Verification">
            <Row
              label="Auto-Verify on Paste"
              detail="Automatically analyse pasted URLs"
              right={<Switch value={autoVerify} onValueChange={setAutoVerify} />}
              last
            />
          </Section>

          {/* Appearance */}
          <Section title="Appearance">
            <Row
              label="Dark Mode"
              detail="Use dark theme"
              right={<Switch value={darkMode} onValueChange={setDarkMode} />}
              last
            />
          </Section>

          {/* Data */}
          <Section title="Data">
            <Row label="Verification History" detail="Browse all verified images" onPress={() => {}} />
            <Row label="Clear Cache" detail="Free up storage space" onPress={() => {}} last />
          </Section>

          {/* Help */}
          <Section title="Help & Support">
            <Row label="How to Verify Images" onPress={() => {}} />
            <Row label="Report an Issue" onPress={() => {}} />
            <Row label="Privacy Policy" onPress={() => {}} last />
          </Section>

          {/* About */}
          <Section title="About">
            <Row label="App Version" right={<Text className="text-sm text-muted">1.0.0</Text>} />
            <Row label="Build" right={<Text className="text-sm text-muted">20260324</Text>} last />
          </Section>

          {/* Sign Out */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="bg-red-50 border border-red-200 rounded-2xl items-center py-4"
          >
            <Text className="text-base font-bold text-error">Sign Out</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
