import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import {
  AccountGender,
  AccountRole,
  INITIAL_ACCOUNTS,
  PersonaType,
  PortalKey,
  useMobileApp,
} from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";

interface AuthScreenProps {
  onNavigatePortal: (portal: PortalKey) => void;
}

const PERSONA_OPTIONS: Array<{ value: PersonaType; label: string }> = [
  { value: "student", label: "University Student" },
  { value: "young_professional", label: "Young Professional" },
  { value: "family", label: "Family Residence" },
  { value: "female_only", label: "Female-Only Flat" },
];

export const AuthScreen: React.FC<AuthScreenProps> = ({ onNavigatePortal }) => {
  const { sessionUser, signIn, quickSignIn, registerAccount, signOut } = useMobileApp();

  const [mode, setMode] = useState<"signin" | "register" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [org, setOrg] = useState("");
  const [role, setRole] = useState<Exclude<AccountRole, "admin">>("renter");
  const [personaType, setPersonaType] = useState<PersonaType>("student");
  const [gender, setGender] = useState<AccountGender | null>(null);
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState("");

  const handleSignIn = () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg("Enter your registered email address and password.");
      return;
    }
    const res = signIn(email, password);
    if (!res.ok) {
      setErrorMsg(res.error || "Sign in failed.");
      return;
    }
    setStatusMsg(`Signed in as ${res.user?.fullName}.`);
  };

  const handleRegister = () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!gender) {
      setErrorMsg("Please select your gender (Male or Female).");
      return;
    }
    if (fullName.trim().length < 2 || !email.includes("@") || phoneNumber.trim().length < 10 || password.length < 8) {
      setErrorMsg("Fill full name, valid email, 10+ digit BD mobile, and 8+ char password.");
      return;
    }
    const res = registerAccount({
      fullName,
      email,
      phoneNumber,
      gender,
      password,
      role,
      personaType: role === "renter" ? personaType : undefined,
      institutionOrCompany: org,
    });
    if (!res.ok) {
      setErrorMsg(res.error || "Registration failed.");
      return;
    }
    setStatusMsg(`Account created for ${res.user?.fullName}.`);
  };

  if (sessionUser) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="VERIFIED RENTPULSE ACCOUNT"
          title={`Welcome, ${sessionUser.fullName}`}
          subtitle={`${sessionUser.email} • ${sessionUser.phoneNumber} • ${sessionUser.gender === "female" ? "Female" : "Male"}`}
          badgeLabel={
            sessionUser.role === "admin"
              ? "Compliance Admin"
              : sessionUser.role === "landlord"
              ? "Property Owner"
              : "Verified Renter"
          }
        />

        {statusMsg && (
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>✓ {statusMsg}</Text>
          </View>
        )}

        <EditorialCard style={styles.card}>
          <Text style={styles.sectionTitle}>Your Workspace Shortcuts</Text>
          <View style={styles.shortcutList}>
            {sessionUser.role === "landlord" && (
              <>
                <EditorialButton
                  label="➕ List a Residential Property"
                  variant="primary"
                  onPress={() => onNavigatePortal("LIST_PROPERTY")}
                />
                <EditorialButton
                  label="📅 Landlord Viewing Schedule"
                  variant="mint"
                  onPress={() => onNavigatePortal("SCHEDULE")}
                />
                <EditorialButton
                  label="🔐 Tenant Dossier Review Portal"
                  variant="outline"
                  onPress={() => onNavigatePortal("DOSSIER")}
                />
              </>
            )}

            {sessionUser.role === "admin" && (
              <>
                <EditorialButton
                  label="🛡️ Open Admin Operations Panel"
                  variant="primary"
                  onPress={() => onNavigatePortal("ADMIN")}
                />
                <EditorialButton
                  label="📜 Deed Anti-Fraud Registry"
                  variant="mint"
                  onPress={() => onNavigatePortal("DEED_VERIFY")}
                />
                <EditorialButton
                  label="🏠 Discovery & Feed Moderation Check"
                  variant="outline"
                  onPress={() => onNavigatePortal("DISCOVER")}
                />
              </>
            )}

            {sessionUser.role === "renter" && (
              <>
                <EditorialButton
                  label="👥 Roommate Synergy Match"
                  variant="primary"
                  onPress={() => onNavigatePortal("ROOMMATES")}
                />
                <EditorialButton
                  label="🏠 Discovery & Map Feed"
                  variant="mint"
                  onPress={() => onNavigatePortal("DISCOVER")}
                />
                <EditorialButton
                  label="🔒 AES-256 Tenancy Dossier Vault"
                  variant="outline"
                  onPress={() => onNavigatePortal("DOSSIER")}
                />
              </>
            )}
          </View>

          <EditorialButton
            label="Sign Out / Switch Account"
            variant="terracotta"
            size="sm"
            onPress={() => {
              signOut();
              setStatusMsg(null);
            }}
            style={{ marginTop: 14 }}
          />
        </EditorialCard>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenHeader
        eyebrow="DHAKA TENANCY & OWNER PORTAL"
        title={mode === "register" ? "Create Account" : mode === "forgot" ? "Reset Password" : "Sign In to RentPulse"}
        subtitle="Sign in with a Verified Renter, Property Owner (Landlord), or Compliance Admin persona."
        badgeLabel="RBAC Security"
      />

      {/* Mode Switcher */}
      <View style={styles.modeTabs}>
        <TouchableOpacity
          onPress={() => {
            setMode("signin");
            setErrorMsg(null);
          }}
          style={[styles.modeTab, mode === "signin" && styles.modeTabActive]}
        >
          <Text style={[styles.modeTabText, mode === "signin" && styles.modeTabTextActive]}>
            Sign In
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setMode("register");
            setErrorMsg(null);
          }}
          style={[styles.modeTab, mode === "register" && styles.modeTabActive]}
        >
          <Text style={[styles.modeTabText, mode === "register" && styles.modeTabTextActive]}>
            Register
          </Text>
        </TouchableOpacity>
      </View>

      {errorMsg && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>⚠ {errorMsg}</Text>
        </View>
      )}
      {statusMsg && (
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>✓ {statusMsg}</Text>
        </View>
      )}

      {mode === "signin" && (
        <EditorialCard style={styles.card}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={THEME.colors.inkTertiary}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />

          <View style={styles.passHead}>
            <Text style={styles.label}>Password</Text>
            <TouchableOpacity onPress={() => setShowPass((v) => !v)}>
              <Text style={styles.linkText}>{showPass ? "Hide" : "Show"}</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            placeholderTextColor={THEME.colors.inkTertiary}
            secureTextEntry={!showPass}
            autoCapitalize="none"
            style={styles.input}
          />

          <EditorialButton label="Sign In to RentPulse" variant="primary" onPress={handleSignIn} />

          <TouchableOpacity onPress={() => setMode("forgot")} style={{ marginTop: 10, alignSelf: "flex-end" }}>
            <Text style={styles.linkText}>Forgot password?</Text>
          </TouchableOpacity>
        </EditorialCard>
      )}

      {mode === "register" && (
        <EditorialCard style={styles.card}>
          <Text style={styles.label}>Select Role</Text>
          <View style={styles.roleRow}>
            <TouchableOpacity
              onPress={() => setRole("renter")}
              style={[styles.roleChip, role === "renter" && styles.roleChipActive]}
            >
              <Text style={[styles.roleChipText, role === "renter" && styles.roleChipTextActive]}>
                Renter / Flatmate
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setRole("landlord")}
              style={[styles.roleChip, role === "landlord" && styles.roleChipActive]}
            >
              <Text style={[styles.roleChipText, role === "landlord" && styles.roleChipTextActive]}>
                Property Owner
              </Text>
            </TouchableOpacity>
          </View>

          {role === "renter" && (
            <>
              <Text style={styles.label}>Living Persona</Text>
              <View style={styles.personaWrap}>
                {PERSONA_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => setPersonaType(opt.value)}
                    style={[styles.personaChip, personaType === opt.value && styles.roleChipActive]}
                  >
                    <Text
                      style={[
                        styles.personaText,
                        personaType === opt.value && styles.roleChipTextActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          <Text style={styles.label}>Full Legal Name *</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="e.g. Tariqul Islam"
            placeholderTextColor={THEME.colors.inkTertiary}
            style={styles.input}
          />

          <Text style={styles.label}>Gender *</Text>
          <View style={styles.roleRow}>
            {(
              [
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
              ] as const
            ).map((opt) => (
              <TouchableOpacity
                key={opt.value}
                onPress={() => setGender(opt.value)}
                style={[styles.roleChip, gender === opt.value && styles.roleChipActive]}
              >
                <Text style={[styles.roleChipText, gender === opt.value && styles.roleChipTextActive]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={THEME.colors.inkTertiary}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />

          <Text style={styles.label}>Bangladesh Mobile (+880) *</Text>
          <TextInput
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="+880 1711-000000"
            placeholderTextColor={THEME.colors.inkTertiary}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <Text style={styles.label}>University / Company (Optional)</Text>
          <TextInput
            value={org}
            onChangeText={setOrg}
            placeholder="e.g. North South University"
            placeholderTextColor={THEME.colors.inkTertiary}
            style={styles.input}
          />

          <Text style={styles.label}>Password (8+ chars) *</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Strong password"
            placeholderTextColor={THEME.colors.inkTertiary}
            secureTextEntry={!showPass}
            style={styles.input}
          />

          <EditorialButton label="Create Verified Account" variant="primary" onPress={handleRegister} />
        </EditorialCard>
      )}

      {mode === "forgot" && (
        <EditorialCard style={styles.card}>
          <Text style={styles.label}>Registered Email Address</Text>
          <TextInput
            value={resetEmail}
            onChangeText={setResetEmail}
            placeholder="you@example.com"
            placeholderTextColor={THEME.colors.inkTertiary}
            autoCapitalize="none"
            style={styles.input}
          />
          <EditorialButton
            label="Send Recovery Instructions"
            variant="primary"
            onPress={() => {
              setStatusMsg(`Recovery notice prepared for ${resetEmail || "your email"}.`);
              setMode("signin");
            }}
          />
        </EditorialCard>
      )}

      {/* 1-Tap Verified Demo Personas */}
      <EditorialCard style={styles.card}>
        <Text style={styles.sectionTitle}>Instant Verified Demo Personas</Text>
        <Text style={styles.subText}>
          Test RBAC roles in 1 tap without typing credentials manually:
        </Text>

        {INITIAL_ACCOUNTS.map((demo) => (
          <View key={demo.id} style={styles.demoRow}>
            <View style={{ flex: 1 }}>
              <View style={styles.demoNameLine}>
                <Text style={styles.demoName}>{demo.fullName}</Text>
                <GlassBadge
                  label={demo.role.toUpperCase()}
                  variant={demo.role === "admin" ? "terracotta" : demo.role === "landlord" ? "forest" : "neutral"}
                  size="sm"
                />
              </View>
              <Text style={styles.demoEmail}>{demo.email}</Text>
              <Text style={styles.demoOrg}>{demo.institutionOrCompany}</Text>
            </View>
            <EditorialButton
              label="Use"
              size="sm"
              variant="outline"
              onPress={() => quickSignIn(demo.id)}
            />
          </View>
        ))}
      </EditorialCard>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: THEME.colors.canvas },
  content: { paddingHorizontal: THEME.spacing.lg, paddingTop: THEME.spacing.md, paddingBottom: 40 },
  card: { marginBottom: 14 },
  modeTabs: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: THEME.radii.pill,
    padding: 4,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    marginBottom: 12,
  },
  modeTab: { flex: 1, paddingVertical: 10, borderRadius: THEME.radii.pill, alignItems: "center" },
  modeTabActive: { backgroundColor: THEME.colors.surface },
  modeTabText: { fontSize: 13, fontWeight: "600", color: THEME.colors.inkSecondary },
  modeTabTextActive: { color: THEME.colors.forest, fontWeight: "700" },
  label: { fontSize: 11.5, fontWeight: "700", color: THEME.colors.inkSecondary, marginBottom: 4, marginTop: 4 },
  passHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  linkText: { fontSize: 11.5, fontWeight: "700", color: THEME.colors.forest },
  input: {
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.md,
    backgroundColor: THEME.colors.surfaceSubtle,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
  roleRow: { flexDirection: "row", gap: 8, marginBottom: 10 },
  roleChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
    alignItems: "center",
  },
  roleChipActive: { backgroundColor: THEME.colors.forestLight, borderColor: THEME.colors.forest },
  roleChipText: { fontSize: 12, fontWeight: "600", color: THEME.colors.inkSecondary },
  roleChipTextActive: { color: THEME.colors.forest, fontWeight: "700" },
  personaWrap: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 10 },
  personaChip: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  personaText: { fontSize: 11, fontWeight: "600", color: THEME.colors.inkSecondary },
  sectionTitle: { fontFamily: THEME.fonts.display, fontSize: 16.5, fontWeight: "700", color: THEME.colors.inkPrimary, marginBottom: 4 },
  subText: { fontSize: 11.5, color: THEME.colors.inkSecondary, marginBottom: 10 },
  demoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
  },
  demoNameLine: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  demoName: { fontSize: 13.5, fontWeight: "700", color: THEME.colors.inkPrimary },
  demoEmail: { fontSize: 11, color: THEME.colors.inkSecondary, marginTop: 1 },
  demoOrg: { fontSize: 10.5, color: THEME.colors.inkTertiary },
  shortcutList: { gap: 8, marginTop: 8 },
  errorBox: {
    backgroundColor: THEME.colors.terracottaLight,
    borderWidth: 1,
    borderColor: THEME.colors.terracotta,
    borderRadius: THEME.radii.md,
    padding: 10,
    marginBottom: 10,
  },
  errorText: { fontSize: 12, fontWeight: "600", color: THEME.colors.terracotta },
  statusBox: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: THEME.radii.md,
    padding: 10,
    marginBottom: 10,
  },
  statusText: { fontSize: 12, fontWeight: "600", color: THEME.colors.forest },
});
