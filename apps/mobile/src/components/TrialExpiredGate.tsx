import React, { useEffect, useState } from "react";
import {
  AppState,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { THEME } from "../constants/theme";
import { EditorialCard } from "./TactileCard";
import { EditorialButton } from "./TactileButton";
import { GlassBadge } from "./BadgePill";
import {
  DEMO_EXPIRES_AT_ISO,
  isDemoTrialExpired,
  LINKEDIN_LAUNCH_URL,
} from "../config/demoConfig";

interface TrialExpiredGateProps {
  children: React.ReactNode;
}

export const TrialExpiredGate: React.FC<TrialExpiredGateProps> = ({ children }) => {
  const [expired, setExpired] = useState<boolean>(() =>
    isDemoTrialExpired(DEMO_EXPIRES_AT_ISO)
  );
  const [openError, setOpenError] = useState<string | null>(null);

  useEffect(() => {
    if (!DEMO_EXPIRES_AT_ISO) return;

    const recheck = () => {
      setExpired(isDemoTrialExpired(DEMO_EXPIRES_AT_ISO));
    };

    recheck();
    const timer = setInterval(recheck, 60_000);
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") recheck();
    });

    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, []);

  if (!expired) {
    return <>{children}</>;
  }

  const handleOpenLinkedIn = async () => {
    setOpenError(null);
    try {
      await Linking.openURL(LINKEDIN_LAUNCH_URL);
    } catch {
      setOpenError(`Open in browser: ${LINKEDIN_LAUNCH_URL}`);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandRow}>
          <Image
            source={require("../../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>RentPulse</Text>
        </View>

        <EditorialCard style={styles.card}>
          <View style={styles.badgeWrap}>
            <GlassBadge label="30-DAY DEMO EXPIRED" variant="terracotta" size="sm" />
          </View>

          <Text style={styles.title}>Trial Has Expired</Text>
          <Text style={styles.bodyText}>
            Your 1-month preview access for the RentPulse demo app has ended. Thank you for exploring Dhaka&apos;s verified rental ecosystem!
          </Text>

          <View style={styles.noticeBox}>
            <Text style={styles.noticeHeading}>Official Launch Notification</Text>
            <Text style={styles.noticeText}>
              You will be notified as soon as we launch the full public release. Stay connected and follow my LinkedIn for launch announcements and updates:
            </Text>
            <TouchableOpacity onPress={handleOpenLinkedIn} activeOpacity={0.75}>
              <Text style={styles.urlText}>{LINKEDIN_LAUNCH_URL}</Text>
            </TouchableOpacity>
          </View>

          <EditorialButton
            label="Follow @nomanexe on LinkedIn →"
            variant="primary"
            onPress={handleOpenLinkedIn}
          />

          {openError && <Text style={styles.errorText}>{openError}</Text>}
        </EditorialCard>

        <Text style={styles.footerNote}>
          Demo validity ended cleanly • RentPulse Bangladesh
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: THEME.spacing.xl,
    paddingVertical: THEME.spacing.xxl,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  logo: {
    width: 44,
    height: 36,
  },
  brandName: {
    fontFamily: THEME.fonts.display,
    fontSize: 26,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.4,
  },
  card: {
    padding: THEME.spacing.xl,
  },
  badgeWrap: {
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  title: {
    fontFamily: THEME.fonts.display,
    fontSize: 26,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
  bodyText: {
    fontSize: 14.5,
    lineHeight: 22,
    color: THEME.colors.inkSecondary,
    marginBottom: 18,
  },
  noticeBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.18)",
    borderRadius: THEME.radii.md,
    padding: 14,
    marginBottom: 18,
  },
  noticeHeading: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.7,
    color: THEME.colors.forest,
    marginBottom: 6,
  },
  noticeText: {
    fontSize: 13.5,
    lineHeight: 20,
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  urlText: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.colors.forest,
    textDecorationLine: "underline",
  },
  errorText: {
    marginTop: 10,
    fontSize: 12,
    color: THEME.colors.terracotta,
    textAlign: "center",
  },
  footerNote: {
    textAlign: "center",
    fontSize: 11.5,
    color: THEME.colors.inkTertiary,
    marginTop: 20,
  },
});
