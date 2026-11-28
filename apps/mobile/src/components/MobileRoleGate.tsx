import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import {
  AccountRole,
  INITIAL_ACCOUNTS,
  PortalKey,
  useMobileApp,
} from "../context/MobileAppContext";
import { EditorialCard } from "./TactileCard";
import { EditorialButton } from "./TactileButton";
import { ScreenHeader } from "./ScreenHeader";

const ROLE_LABELS: Record<AccountRole, string> = {
  renter: "Verified Renter",
  landlord: "Property Owner (Landlord)",
  admin: "Compliance Admin",
};

interface MobileRoleGateProps {
  allowedRoles: AccountRole[];
  title: string;
  description: string;
  badgeText?: string;
  onNavigatePortal?: (portal: PortalKey) => void;
  children: React.ReactNode;
}

/**
 * Mobile RBAC access gate matching apps/web/components/auth/RoleAccessGate.tsx.
 * Enforces signed-in session and role boundaries before rendering protected data.
 */
export const MobileRoleGate: React.FC<MobileRoleGateProps> = ({
  allowedRoles,
  title,
  description,
  badgeText = "Restricted Access",
  onNavigatePortal,
  children,
}) => {
  const { sessionUser, quickSignIn } = useMobileApp();

  if (sessionUser && allowedRoles.includes(sessionUser.role)) {
    return <>{children}</>;
  }

  const quickChoices = INITIAL_ACCOUNTS.filter((acc) => allowedRoles.includes(acc.role));

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        eyebrow={sessionUser ? "403 • RESTRICTED ROLE" : "AUTHENTICATION REQUIRED"}
        title={title}
        subtitle={description}
        badgeLabel={badgeText}
      />

      <EditorialCard style={styles.card}>
        <Text style={styles.cardTitle}>
          {sessionUser
            ? `Signed in as ${sessionUser.fullName} (${ROLE_LABELS[sessionUser.role]})`
            : "Sign In Required"}
        </Text>
        <Text style={styles.cardBody}>
          Required Permission: {allowedRoles.map((r) => ROLE_LABELS[r]).join(" • ")}
        </Text>

        {quickChoices.length > 0 && (
          <View style={styles.quickBox}>
            <Text style={styles.quickLabel}>ONE-TAP VERIFIED DEMO ACCESS</Text>
            {quickChoices.map((demo) => (
              <EditorialButton
                key={demo.id}
                label={`Sign in as ${demo.fullName} (${demo.role.toUpperCase()})`}
                size="sm"
                variant="primary"
                onPress={() => quickSignIn(demo.id)}
                style={{ marginTop: 6 }}
              />
            ))}
          </View>
        )}

        {onNavigatePortal && (
          <EditorialButton
            label="Open Full Sign In / Register Portal"
            size="sm"
            variant="outline"
            onPress={() => onNavigatePortal("AUTH")}
            style={{ marginTop: 10 }}
          />
        )}
      </EditorialCard>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  content: {
    paddingHorizontal: THEME.spacing.lg,
    paddingTop: THEME.spacing.md,
    paddingBottom: 42,
  },
  card: {
    marginTop: 6,
  },
  cardTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 16.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
  },
  cardBody: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    lineHeight: 17,
  },
  quickBox: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
  },
  quickLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.4,
    marginBottom: 4,
  },
});
