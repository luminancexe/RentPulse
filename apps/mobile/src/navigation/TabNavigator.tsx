import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar as RNStatusBar,
  Animated,
  Easing,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { THEME } from "../constants/theme";
import { EcosystemHeaderBar, PortalKey } from "../components/EcosystemHeaderBar";
import { HomeScreen } from "../screens/HomeScreen";
import { DiscoverScreen } from "../screens/DiscoverScreen";
import { RoommatesScreen } from "../screens/RoommatesScreen";
import { DossierScreen } from "../screens/DossierScreen";
import { ScheduleScreen } from "../screens/ScheduleScreen";
import { InspectionScreen } from "../screens/InspectionScreen";
import { LedgerScreen } from "../screens/LedgerScreen";
import { LeaseScreen } from "../screens/LeaseScreen";
import { DmpCimsScreen } from "../screens/DmpCimsScreen";
import { DeedVerifyScreen } from "../screens/DeedVerifyScreen";

type BottomTabKey = "DISCOVER" | "ROOMMATES" | "DOSSIER" | "SCHEDULE" | "INSPECTION" | "LEDGER";

interface TabItem {
  key: BottomTabKey;
  label: string;
  icon: string;
}

const TABS: TabItem[] = [
  { key: "DISCOVER", label: "Discover", icon: "🔍" },
  { key: "ROOMMATES", label: "Roommates", icon: "👥" },
  { key: "DOSSIER", label: "Vault", icon: "🔒" },
  { key: "SCHEDULE", label: "Owner Slots", icon: "📅" },
  { key: "INSPECTION", label: "Camera", icon: "📸" },
  { key: "LEDGER", label: "Ledger", icon: "💳" },
];

export const TabNavigator: React.FC = () => {
  const [activePortal, setActivePortal] = useState<PortalKey>("HOME");
  const [discoverFilter, setDiscoverFilter] = useState<string | undefined>(undefined);
  const insets = useSafeAreaInsets();

  const screenFade = useRef(new Animated.Value(1)).current;
  const screenSlideY = useRef(new Animated.Value(0)).current;

  const topInset =
    insets.top > 0
      ? insets.top
      : Platform.OS === "ios"
      ? 47
      : Platform.OS === "android"
      ? RNStatusBar.currentHeight ?? 24
      : 0;

  const bottomInset =
    insets.bottom > 0 ? insets.bottom : Platform.OS === "ios" ? 20 : 8;

  const navigatePortal = (next: PortalKey, query?: string) => {
    if (query !== undefined) {
      setDiscoverFilter(query || "all");
    } else if (next === "DISCOVER") {
      setDiscoverFilter("all");
    }
    setActivePortal(next);
  };

  // Smooth fade + micro-glide whenever switching portal or tab
  useEffect(() => {
    screenFade.setValue(0.25);
    screenSlideY.setValue(10);
    Animated.parallel([
      Animated.timing(screenFade, {
        toValue: 1,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(screenSlideY, {
        toValue: 0,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [activePortal, screenFade, screenSlideY]);

  const renderActiveScreen = () => {
    switch (activePortal) {
      case "HOME":
        return <HomeScreen onNavigatePortal={navigatePortal} />;
      case "DISCOVER":
        return (
          <DiscoverScreen
            key={discoverFilter || "all"}
            initialFilter={discoverFilter}
            onNavigatePortal={navigatePortal}
          />
        );
      case "ROOMMATES":
        return <RoommatesScreen />;
      case "DOSSIER":
        return <DossierScreen onNavigatePortal={navigatePortal} />;
      case "DEED_VERIFY":
        return <DeedVerifyScreen />;
      case "SCHEDULE":
        return <ScheduleScreen />;
      case "LEASE":
        return <LeaseScreen />;
      case "DMP_CIMS":
        return <DmpCimsScreen />;
      case "INSPECTION":
        return <InspectionScreen />;
      case "LEDGER":
        return <LedgerScreen />;
      default:
        return <HomeScreen onNavigatePortal={navigatePortal} />;
    }
  };

  return (
    <View
      style={[
        styles.safeContainer,
        {
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      {/* Sticky Website-Matched Header Bar (Safe-Area Protected) */}
      <EcosystemHeaderBar
        activePortal={activePortal}
        onSelectPortal={(key) => navigatePortal(key)}
        topOffset={topInset}
      />

      {/* Animated Active Screen */}
      <Animated.View
        style={[
          styles.screenContainer,
          {
            opacity: screenFade,
            transform: [{ translateY: screenSlideY }],
          },
        ]}
      >
        {renderActiveScreen()}
      </Animated.View>

      {/* Editorial Boutique Bottom Tab Bar */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(bottomInset, 8) },
        ]}
      >
        {TABS.map((tab) => {
          const isActive = activePortal === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.82}
              onPress={() => navigatePortal(tab.key)}
              style={[
                styles.tabButton,
                isActive && styles.activeTabButton,
              ]}
            >
              <Text style={[styles.tabIcon, isActive && styles.activeTabIcon]}>
                {tab.icon}
              </Text>
              <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  bottomBar: {
    flexDirection: "row",
    backgroundColor: THEME.colors.surface,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    paddingTop: 8,
    paddingHorizontal: 6,
    justifyContent: "space-around",
    ...THEME.shadows.subtle,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: THEME.radii.lg,
  },
  activeTabButton: {
    backgroundColor: THEME.colors.forestLight,
  },
  tabIcon: {
    fontSize: 17,
    marginBottom: 2,
    opacity: 0.65,
  },
  activeTabIcon: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 10.5,
    fontWeight: "500",
    color: THEME.colors.inkTertiary,
  },
  activeTabLabel: {
    color: THEME.colors.forest,
    fontWeight: "700",
  },
});
