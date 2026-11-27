import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { THEME } from "../constants/theme";
import { DiscoverScreen } from "../screens/DiscoverScreen";
import { RoommatesScreen } from "../screens/RoommatesScreen";
import { DossierScreen } from "../screens/DossierScreen";
import { ScheduleScreen } from "../screens/ScheduleScreen";
import { InspectionScreen } from "../screens/InspectionScreen";
import { LedgerScreen } from "../screens/LedgerScreen";

type TabKey = "DISCOVER" | "ROOMMATES" | "DOSSIER" | "SCHEDULE" | "INSPECTION" | "LEDGER";

interface TabItem {
  key: TabKey;
  label: string;
  icon: string;
}

const TABS: TabItem[] = [
  { key: "DISCOVER", label: "Discover", icon: "🔍" },
  { key: "ROOMMATES", label: "Roommates", icon: "👥" },
  { key: "DOSSIER", label: "Vault", icon: "🔒" },
  { key: "SCHEDULE", label: "Viewing", icon: "📅" },
  { key: "INSPECTION", label: "Camera", icon: "📸" },
  { key: "LEDGER", label: "Ledger", icon: "💳" },
];

export const TabNavigator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("DISCOVER");

  const renderActiveScreen = () => {
    switch (activeTab) {
      case "DISCOVER":
        return <DiscoverScreen />;
      case "ROOMMATES":
        return <RoommatesScreen />;
      case "DOSSIER":
        return <DossierScreen />;
      case "SCHEDULE":
        return <ScheduleScreen />;
      case "INSPECTION":
        return <InspectionScreen />;
      case "LEDGER":
        return <LedgerScreen />;
      default:
        return <DiscoverScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Active Screen View */}
      <View style={styles.screenContainer}>{renderActiveScreen()}</View>

      {/* Editorial Boutique Bottom Tab Bar */}
      <View style={styles.bottomBar}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.82}
              onPress={() => setActiveTab(tab.key)}
              style={[
                styles.tabButton,
                isActive && styles.activeTabButton,
              ]}
            >
              <Text style={[styles.tabIcon, isActive && styles.activeTabIcon]}>{tab.icon}</Text>
              <Text
                style={[
                  styles.tabLabel,
                  isActive && styles.activeTabLabel,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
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
    paddingVertical: 8,
    paddingHorizontal: 8,
    justifyContent: "space-around",
    ...THEME.shadows.subtle,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: THEME.radii.lg,
  },
  activeTabButton: {
    backgroundColor: THEME.colors.forestLight,
  },
  tabIcon: {
    fontSize: 18,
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
