import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/config";
import { member } from "../../constants/mockData";

// static for now: "not_submitted" | "pending" | "approved" | "rejected"
// the KYC screen will update this later
const KYC_STATUS = "not_submitted";

const KYC_LOOK = {
  not_submitted: { label: "Not submitted", color: "#b45309", bg: "#fef3c7" },
  pending: { label: "Pending", color: "#1d4ed8", bg: "#dbeafe" },
  approved: { label: "Approved", color: COLORS.success, bg: "#dcfce7" },
  rejected: { label: "Rejected", color: COLORS.danger, bg: "#fee2e2" },
};

export default function Settings() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(true);

  // change password modal
  const [pwOpen, setPwOpen] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");
  const [showPw, setShowPw] = useState(false);

  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const kyc = KYC_LOOK[KYC_STATUS];

  const closePw = () => {
    setPwOpen(false);
    setPw({ current: "", next: "", confirm: "" });
    setPwError("");
    setShowPw(false);
  };

  const savePw = () => {
    if (!pw.current) return setPwError("Enter your current password");
    if (pw.next.length < 6)
      return setPwError("New password must be at least 6 characters");
    if (pw.next !== pw.confirm) return setPwError("Passwords do not match");
    closePw();
    Alert.alert("Password changed", "Your password was updated. (Static demo)");
  };

  const logout = () =>
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => router.replace("/"),
      },
    ]);

  const Row = ({ icon, label, onPress, right, last }) => (
    <TouchableOpacity
      style={[styles.row, !last && styles.rowBorder]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={19} color={COLORS.brand} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      {right !== undefined ? (
        right
      ) : (
        <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.flex}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Header + profile */}
        <LinearGradient
          colors={[COLORS.brandDark, COLORS.brand]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <Text style={styles.title}>Settings</Text>
        </LinearGradient>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{member.name}</Text>
            <Text style={styles.email}>{member.email}</Text>
            <Text style={styles.email}>+91 {member.phone}</Text>
          </View>
          <View style={styles.pkgBadge}>
            <Ionicons
              name="diamond-outline"
              size={12}
              color={COLORS.brandDark}
            />
            <Text style={styles.pkgText}>{member.packageName}</Text>
          </View>
        </View>

        <View style={styles.idRow}>
          <View style={styles.idBox}>
            <Text style={styles.idLabel}>Member ID</Text>
            <Text style={styles.idValue}>{member.memberId}</Text>
          </View>
          <View style={styles.idBox}>
            <Text style={styles.idLabel}>Joined</Text>
            <Text style={styles.idValue}>{member.joinedAt}</Text>
          </View>
        </View>

        {/* Account */}
        <Text style={styles.section}>Account</Text>
        <View style={styles.group}>
          <Row
            icon="person-outline"
            label="Edit profile"
            onPress={() =>
              Alert.alert(
                "Edit profile",
                "Profile editing will open here. (Static demo)",
              )
            }
          />
          <Row
            icon="shield-checkmark-outline"
            label="KYC verification"
            onPress={() => router.push("/kyc")}
            right={
              <View style={styles.rightWrap}>
                <View style={[styles.statusPill, { backgroundColor: kyc.bg }]}>
                  <Text style={[styles.statusText, { color: kyc.color }]}>
                    {kyc.label}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
              </View>
            }
          />
          <Row
            icon="lock-closed-outline"
            label="Change password"
            onPress={() => setPwOpen(true)}
            last
          />
        </View>

        {/* Preferences */}
        <Text style={styles.section}>Preferences</Text>
        <View style={styles.group}>
          <Row
            icon="notifications-outline"
            label="Notifications"
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#cbd5e1", true: COLORS.brand }}
                thumbColor={COLORS.white}
              />
            }
            last
          />
        </View>

        {/* Support */}
        <Text style={styles.section}>Support</Text>
        <View style={styles.group}>
          <Row
            icon="headset-outline"
            label="Help & support"
            onPress={() =>
              Alert.alert(
                "Help & support",
                "Contact your admin or write to support. (Static demo)",
              )
            }
          />
          <Row
            icon="document-text-outline"
            label="Terms & privacy policy"
            onPress={() =>
              Alert.alert(
                "Terms & privacy policy",
                "The policy page will open here. (Static demo)",
              )
            }
            last
          />
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logout}
          onPress={logout}
          activeOpacity={0.85}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Arthvix · Version 1.0.0</Text>
      </ScrollView>

      {/* Change password sheet */}
      <Modal
        visible={pwOpen}
        transparent
        animationType="slide"
        onRequestClose={closePw}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Pressable style={styles.overlay} onPress={closePw}>
            <Pressable style={styles.sheet} onPress={() => {}}>
              <View style={styles.handle} />
              <Text style={styles.sheetTitle}>Change password</Text>

              {pwError ? <Text style={styles.error}>{pwError}</Text> : null}

              {[
                { key: "current", placeholder: "Current password" },
                { key: "next", placeholder: "New password (min 6 characters)" },
                { key: "confirm", placeholder: "Confirm new password" },
              ].map((f) => (
                <View key={f.key} style={styles.inputWrap}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={19}
                    color={COLORS.brand}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder={f.placeholder}
                    placeholderTextColor="#94a3b8"
                    secureTextEntry={!showPw}
                    autoCapitalize="none"
                    value={pw[f.key]}
                    onChangeText={(t) => {
                      setPw({ ...pw, [f.key]: t });
                      setPwError("");
                    }}
                  />
                </View>
              ))}

              <TouchableOpacity
                style={styles.showRow}
                onPress={() => setShowPw((s) => !s)}
              >
                <Ionicons
                  name={showPw ? "checkbox" : "square-outline"}
                  size={20}
                  color={COLORS.brand}
                />
                <Text style={styles.showText}>Show passwords</Text>
              </TouchableOpacity>

              <View style={styles.sheetActions}>
                <TouchableOpacity style={styles.cancelBtn} onPress={closePw}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={savePw}
                  activeOpacity={0.85}
                >
                  <Text style={styles.saveText}>Update password</Text>
                </TouchableOpacity>
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.page },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 80,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.white },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: -50,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: COLORS.white, fontSize: 20, fontWeight: "800" },
  name: { fontSize: 18, fontWeight: "800", color: COLORS.ink },
  email: { fontSize: 12, color: COLORS.body, marginTop: 2 },
  pkgBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.brandLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    alignSelf: "flex-start",
  },
  pkgText: { fontSize: 11, fontWeight: "800", color: COLORS.brandDark },

  idRow: { flexDirection: "row", gap: 12, marginHorizontal: 20, marginTop: 12 },
  idBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  idLabel: { fontSize: 11, color: COLORS.body },
  idValue: { fontSize: 14, fontWeight: "800", color: COLORS.ink, marginTop: 3 },

  section: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.body,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginHorizontal: 22,
    marginTop: 22,
    marginBottom: 8,
  },
  group: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.line },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.brandLight,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: "600", color: COLORS.ink },
  rightWrap: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: "800" },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  logoutText: { color: COLORS.danger, fontSize: 15, fontWeight: "800" },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 16,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.45)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    paddingBottom: 34,
  },
  handle: {
    alignSelf: "center",
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.line,
    marginBottom: 16,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.ink,
    marginBottom: 12,
  },
  error: {
    color: COLORS.danger,
    fontSize: 13,
    backgroundColor: "#fef2f2",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginTop: 10,
  },
  input: { flex: 1, paddingVertical: 13, fontSize: 15, color: COLORS.ink },
  showRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  showText: { fontSize: 14, color: COLORS.body },
  sheetActions: { flexDirection: "row", gap: 12, marginTop: 20 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.line,
  },
  cancelText: { fontWeight: "700", color: COLORS.body },
  saveBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: COLORS.brand,
  },
  saveText: { fontWeight: "800", color: COLORS.white },
});
