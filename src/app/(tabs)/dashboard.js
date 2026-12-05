import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Share,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/config";
import { member, packages } from "../../constants/mockData"; 

// dummy numbers for now: they come from the backend later
const STATS = [
  { label: "Direct", value: "5", icon: "person-add-outline" },
  { label: "Team", value: "12", icon: "people-outline" },
  { label: "Level", value: "3", icon: "trending-up-outline" },
  { label: "Courses", value: "2", icon: "book-outline" },
];

const LEVELS = [
  { level: 1, percent: "10%", members: 5, amount: 2100 },
  { level: 2, percent: "4%", members: 4, amount: 980 },
  { level: 3, percent: "2.5%", members: 3, amount: 640 },
  { level: 4, percent: "1.5%", members: 0, amount: 0 },
  { level: 5, percent: "1.2%", members: 0, amount: 0 },
  { level: 6, percent: "0.8%", members: 0, amount: 0 },
];

const SITE = "https://arthvix.com"; // change to your real website later

export default function Dashboard() {
  const insets = useSafeAreaInsets();
  const [plan, setPlan] = useState(packages[0]);
  const [copied, setCopied] = useState("");

  const link = `${SITE}/signup?ref-code=${member.referralCode}&plan=${plan.name.toLowerCase()}`;
  const total = LEVELS.reduce((sum, l) => sum + l.amount, 0);

  const copy = async (text, key) => {
    await Clipboard.setStringAsync(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 1500);
  };

  const share = () =>
    Share.share({ message: `Join Arthvix using my link: ${link}` });

  return (
    <View style={styles.flex}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Header + earnings card */}
        <LinearGradient
          colors={[COLORS.brandDark, COLORS.brand]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.sub}>Your team and earnings at a glance</Text>
        </LinearGradient>

        <View style={styles.earnCard}>
          <Text style={styles.earnLabel}>Total earnings</Text>
          <Text style={styles.earnValue}>₹{total.toLocaleString("en-IN")}</Text>
          <View style={styles.earnRow}>
            <View style={styles.earnPill}>
              <Ionicons name="wallet-outline" size={14} color={COLORS.brand} />
              <Text style={styles.earnPillText}>
                Withdrawable ₹{(total - 800).toLocaleString("en-IN")}
              </Text>
            </View>
            <View style={styles.earnPill}>
              <Ionicons name="time-outline" size={14} color={COLORS.brand} />
              <Text style={styles.earnPillText}>Pending ₹800</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.stat}>
              <View style={styles.statIcon}>
                <Ionicons name={s.icon} size={18} color={COLORS.brand} />
              </View>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Referral */}
        <Text style={styles.sectionTitle}>My referral</Text>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Promo code</Text>
          <View style={styles.codeRow}>
            <Text style={styles.code}>{member.referralCode}</Text>
            <TouchableOpacity
              style={styles.copyBtn}
              onPress={() => copy(member.referralCode, "code")}
              activeOpacity={0.85}
            >
              <Ionicons
                name={copied === "code" ? "checkmark" : "copy-outline"}
                size={16}
                color={COLORS.white}
              />
              <Text style={styles.copyText}>
                {copied === "code" ? "Copied" : "Copy"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <Text style={styles.cardLabel}>Select plan</Text>
          <View style={styles.chips}>
            {packages.map((p) => {
              const on = p.id === plan.id;
              return (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.chip, on && styles.chipOn]}
                  onPress={() => setPlan(p)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.chipText, on && styles.chipTextOn]}>
                    {p.name}
                  </Text>
                  <Text style={[styles.chipPrice, on && styles.chipTextOn]}>
                    ₹{p.price.toLocaleString("en-IN")}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.cardLabel}>Joining link</Text>
          <View style={styles.linkBox}>
            <Text style={styles.linkText} numberOfLines={3}>
              {link}
            </Text>
          </View>

          <View style={styles.linkActions}>
            <TouchableOpacity
              style={[styles.copyBtn, { flex: 1, justifyContent: "center" }]}
              onPress={() => copy(link, "link")}
              activeOpacity={0.85}
            >
              <Ionicons
                name={copied === "link" ? "checkmark" : "copy-outline"}
                size={16}
                color={COLORS.white}
              />
              <Text style={styles.copyText}>
                {copied === "link" ? "Copied" : "Copy link"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.shareBtn}
              onPress={share}
              activeOpacity={0.85}
            >
              <Ionicons
                name="share-social-outline"
                size={16}
                color={COLORS.brand}
              />
              <Text style={styles.shareText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Level income */}
        <Text style={styles.sectionTitle}>Level income</Text>
        <View style={styles.card}>
          {LEVELS.map((l, i) => (
            <View
              key={l.level}
              style={[styles.levelRow, i > 0 && styles.levelBorder]}
            >
              <View style={styles.levelBadge}>
                <Text style={styles.levelNum}>L{l.level}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.levelTitle}>
                  Level {l.level} · {l.percent}
                </Text>
                <Text style={styles.levelSub}>{l.members} members</Text>
              </View>
              <Text
                style={[
                  styles.levelAmount,
                  l.amount === 0 && { color: COLORS.body },
                ]}
              >
                ₹{l.amount.toLocaleString("en-IN")}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.page },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 90,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.white },
  sub: { fontSize: 14, color: COLORS.brandLight, marginTop: 4 },

  earnCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: -60,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  earnLabel: { fontSize: 13, color: COLORS.body },
  earnValue: {
    fontSize: 34,
    fontWeight: "800",
    color: COLORS.ink,
    marginTop: 4,
  },
  earnRow: { flexDirection: "row", gap: 10, marginTop: 14, flexWrap: "wrap" },
  earnPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.brandLight,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  earnPillText: { fontSize: 12, fontWeight: "700", color: COLORS.brandDark },

  statsGrid: {
    flexDirection: "row",
    gap: 10,
    marginHorizontal: 20,
    marginTop: 14,
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: "center",
    paddingVertical: 12,
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.brandLight,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.ink,
    marginTop: 6,
  },
  statLabel: { fontSize: 11, color: COLORS.body, marginTop: 1 },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.ink,
    marginHorizontal: 20,
    marginTop: 22,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  cardLabel: { fontSize: 12, color: COLORS.body, marginBottom: 6 },
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  code: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.brand,
    letterSpacing: 1,
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.brand,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  copyText: { color: COLORS.white, fontWeight: "700", fontSize: 13 },
  divider: { height: 1, backgroundColor: COLORS.line, marginVertical: 16 },

  chips: { flexDirection: "row", gap: 10, marginBottom: 16 },
  chip: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: COLORS.white,
  },
  chipOn: { backgroundColor: COLORS.brand, borderColor: COLORS.brand },
  chipText: { fontSize: 14, fontWeight: "700", color: COLORS.ink },
  chipPrice: { fontSize: 12, color: COLORS.body, marginTop: 2 },
  chipTextOn: { color: COLORS.white },

  linkBox: {
    backgroundColor: COLORS.page,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    padding: 12,
  },
  linkText: { fontSize: 13, color: COLORS.ink },
  linkActions: { flexDirection: "row", gap: 10, marginTop: 12 },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1.5,
    borderColor: COLORS.brand,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  shareText: { color: COLORS.brand, fontWeight: "700", fontSize: 13 },

  levelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  levelBorder: { borderTopWidth: 1, borderTopColor: COLORS.line },
  levelBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.brandLight,
    alignItems: "center",
    justifyContent: "center",
  },
  levelNum: { fontSize: 14, fontWeight: "800", color: COLORS.brandDark },
  levelTitle: { fontSize: 14, fontWeight: "700", color: COLORS.ink },
  levelSub: { fontSize: 12, color: COLORS.body, marginTop: 2 },
  levelAmount: { fontSize: 15, fontWeight: "800", color: COLORS.success },
});
