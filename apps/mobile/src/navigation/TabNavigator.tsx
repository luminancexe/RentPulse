import React, { useEffect, useMemo, useRef, useState } from "react";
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
import {
  MobileAppProvider,
  PortalKey,
  useMobileApp,
} from "../context/MobileAppContext";
import { EcosystemHeaderBar } from "../components/EcosystemHeaderBar";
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
import { AuthScreen } from "../screens/AuthScreen";
import { AdminScreen } from "../screens/AdminScreen";
import { ListPropertyScreen } from "../screens/ListPropertyScreen";
import { LegalScreen } from "../screens/LegalScreen";

type BottomTabKey =
  | "DISCOVER"
  | "ROOMMATES"
  | "DOSSIER"
  | "SCHEDULE"
  | "INSPECTION"
  | "LEDGER"
  | "ADMIN"
  | "AUTH";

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

const NavigatorShell: React.FC = () => {
  const { sessionUser } = useMobileApp();
  const [activePortal, setActivePortal] = useState<PortalKey>("HOME");
  const [discoverFilter, setDiscoverFilter] = useState<string | undefined>(undefined);
  const insets = useSafeAreaInsets();
  const screenFade = useRef(new Animated.Value(1)).current;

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

  useEffect(() => {
    screenFade.setValue(0.86);
    Animated.timing(screenFade, {
      toValue: 1,
      duration: 110,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [activePortal, screenFade]);

  // Role-tailored bottom navigation bar: Landlords see Owner Slots (SCHEDULE); Renters/Guests see Auth; Admins see Admin
  const visibleBottomTabs = useMemo<TabItem[]>(() => {
    if (sessionUser?.role === "landlord") {
      return TABS;
    }
    if (sessionUser?.role === "admin") {
      return [
        { key: "DISCOVER", label: "Discover", icon: "🔍" },
        { key: "ADMIN", label: "Admin", icon: "🛡️" },
        { key: "DOSSIER", label: "Vault", icon: "🔒" },
        { key: "LEDGER", label: "Ledger", icon: "💳" },
        { key: "AUTH", label: "Account", icon: "👤" },
      ];
    }
    return [
      { key: "DISCOVER", label: "Discover", icon: "🔍" },
      { key: "ROOMMATES", label: "Roommates", icon: "👥" },
      { key: "DOSSIER", label: "Vault", icon: "🔒" },
      { key: "INSPECTION", label: "Camera", icon: "📸" },
      { key: "LEDGER", label: "Ledger", icon: "💳" },
      { key: "AUTH", label: "Account", icon: "👤" },
    ];
  }, [sessionUser?.role]);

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
      case "LIST_PROPERTY":
        return <ListPropertyScreen onNavigatePortal={navigatePortal} />;
      case "ADMIN":
        return <AdminScreen onNavigatePortal={navigatePortal} />;
      case "DEED_VERIFY":
        return <DeedVerifyScreen onNavigatePortal={navigatePortal} />;
      case "SCHEDULE":
        return <ScheduleScreen onNavigatePortal={navigatePortal} />;
      case "LEASE":
        return <LeaseScreen onNavigatePortal={navigatePortal} />;
      case "DMP_CIMS":
        return <DmpCimsScreen onNavigatePortal={navigatePortal} />;
      case "INSPECTION":
        return <InspectionScreen onNavigatePortal={navigatePortal} />;
      case "LEDGER":
        return <LedgerScreen onNavigatePortal={navigatePortal} />;
      case "LEGAL":
        return <LegalScreen />;
      case "AUTH":
        return <AuthScreen onNavigatePortal={navigatePortal} />;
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
      <EcosystemHeaderBar
        activePortal={activePortal}
        onSelectPortal={(key) => navigatePortal(key)}
        topOffset={topInset}
      />

      <Animated.View style={[styles.screenContainer, { opacity: screenFade }]}>
        {renderActiveScreen()}
      </Animated.View>

      <View style={[styles.bottomBar, { paddingBottom: Math.max(bottomInset, 8) }]}>
        {visibleBottomTabs.map((tab) => {
          const isActive = activePortal === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.82}
              onPress={() => navigatePortal(tab.key)}
              style={[styles.tabButton, isActive && styles.activeTabButton]}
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

export const TabNavigator: React.FC = () => (
  <MobileAppProvider>
    <NavigatorShell />
  </MobileAppProvider>
);

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: THEME.colors.canvas },
  screenContainer: { flex: 1, backgroundColor: THEME.colors.canvas },
  bottomBar: {
    flexDirection: "row",
    backgroundColor: THEME.colors.surface,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    paddingTop: 8,
    paddingHorizontal: 6,
    justifyContent: "space-around",
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
    paddingHorizontal: 7,
    borderRadius: THEME.radii.lg,
  },
  activeTabButton: { backgroundColor: THEME.colors.forestLight },
  tabIcon: { fontSize: 16.5, marginBottom: 2, opacity: 0.65 },
  activeTabIcon: { opacity: 1 },
  tabLabel: { fontSize: 10, fontWeight: "500", color: THEME.colors.inkTertiary },
  activeTabLabel: { color: THEME.colors.forest, fontWeight: "700" },
});
