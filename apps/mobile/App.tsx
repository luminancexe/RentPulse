import React from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import { TabNavigator } from "./src/navigation/TabNavigator";
import { TrialExpiredGate } from "./src/components/TrialExpiredGate";

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar style="dark" backgroundColor="#FFFFFF" translucent />
      <TrialExpiredGate>
        <TabNavigator />
      </TrialExpiredGate>
    </SafeAreaProvider>
  );
}
