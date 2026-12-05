import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Share,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/config";
import { member, sliders } from "../../constants/mockData";

const { width } = Dimensions.get("window");
const SLIDE_W = width - 40;

const SLIDE_COLORS = [
  ["#0f766e", "#14b8a6"],
  ["#115e59", "#0f766e"],
  ["#134e4a", "#0d9488"],
];

const ACTIONS = [
  { label: "Courses", icon: "book-outline", route: "/courses" },
  { label: "Referral", icon: "link-outline", route: "/referral" },
  { label: "Live Class", icon: "videocam-outline", route: null },
  { label: "Support", icon: "headset-outline", route: null },
];

const STATS = [
  { label: "My Team", value: "12", icon: "people-outline" },
  { label: "Earnings", value: "₹4,250", icon: "wallet-outline" },
  { label: "Level", value: "3", icon: "trending-up-outline" },
];

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const listRef = useRef(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);

  // auto-scroll the slider every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % sliders.length;
      listRef.current?.scrollToOffset({
        offset: next * SLIDE_W,
        animated: true,
      });
      indexRef.current = next;
      setIndex(next);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const onSlideEnd = (e) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / SLIDE_W);
    indexRef.current = i;
    setIndex(i);
  };

  const shareCode = () =>
    Share.share({
      message: `Join Arthvix with my referral code ${member.referralCode}`,
    });

  const firstName = member.name.split(" ")[0];

  return (
    <View style={styles.flex}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Header */}
        <LinearGradient
          colors={[COLORS.brandDark, COLORS.brand]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.hello}>Welcome back,</Text>
              <Text style={styles.name}>{firstName} 👋</Text>
            </View>
            <TouchableOpacity style={styles.bell} activeOpacity={0.8}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={COLORS.white}
              />
              <View style={styles.bellDot} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Slider */}
        <View style={styles.sliderWrap}>
          <FlatList
            ref={listRef}
            data={sliders}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onSlideEnd}
            getItemLayout={(_, i) => ({
              length: SLIDE_W,
              offset: SLIDE_W * i,
              index: i,
            })}
            renderItem={({ item, index: i }) => (
              <LinearGradient
                colors={SLIDE_COLORS[i % SLIDE_COLORS.length]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.slide}
              >
                <View style={styles.slideCircle} />
                <Text style={styles.slideTitle}>{item.title}</Text>
                <Text style={styles.slideSub}>{item.subtitle}</Text>
              </LinearGradient>
            )}
          />
          <View style={styles.dots}>
            {sliders.map((s, i) => (
              <View
                key={s.id}
                style={[styles.dot, i === index && styles.dotOn]}
              />
            ))}
          </View>
        </View>

        {/* Package + referral card */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View>
              <Text style={styles.cardLabel}>Current package</Text>
              <Text style={styles.cardValue}>{member.packageName}</Text>
            </View>
            <View style={styles.badge}>
              <Ionicons
                name="checkmark-circle"
                size={14}
                color={COLORS.success}
              />
              <Text style={styles.badgeText}>Active</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.cardTop}>
            <View>
              <Text style={styles.cardLabel}>My referral code</Text>
              <Text style={styles.code}>{member.referralCode}</Text>
            </View>
            <TouchableOpacity
              style={styles.shareBtn}
              onPress={shareCode}
              activeOpacity={0.85}
            >
              <Ionicons
                name="share-social-outline"
                size={16}
                color={COLORS.white}
              />
              <Text style={styles.shareText}>Share</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.memberId}>Member ID: {member.memberId}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.stat}>
              <Ionicons name={s.icon} size={20} color={COLORS.brand} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <View style={styles.actionsRow}>
          {ACTIONS.map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.action}
              activeOpacity={0.8}
              onPress={() => a.route && router.navigate(a.route)}
            >
              <View style={styles.actionIcon}>
                <Ionicons name={a.icon} size={22} color={COLORS.brand} />
              </View>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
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
    paddingBottom: 70,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hello: { fontSize: 14, color: COLORS.brandLight },
  name: { fontSize: 24, fontWeight: "800", color: COLORS.white, marginTop: 2 },
  bell: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  bellDot: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#f87171",
  },

  sliderWrap: { marginTop: -50, marginHorizontal: 20, width: SLIDE_W },
  slide: {
    width: SLIDE_W,
    height: 150,
    borderRadius: 18,
    padding: 22,
    justifyContent: "center",
    overflow: "hidden",
  },
  slideCircle: {
    position: "absolute",
    right: -30,
    top: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  slideTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.white,
    maxWidth: "80%",
  },
  slideSub: {
    fontSize: 14,
    color: COLORS.brandLight,
    marginTop: 6,
    maxWidth: "80%",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 10,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.line },
  dotOn: { width: 20, backgroundColor: COLORS.brand },

  card: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardLabel: { fontSize: 12, color: COLORS.body },
  cardValue: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.ink,
    marginTop: 2,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#f0fdf4",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: COLORS.success },
  divider: { height: 1, backgroundColor: COLORS.line, marginVertical: 14 },
  code: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.brand,
    letterSpacing: 1,
    marginTop: 2,
  },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.brand,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  shareText: { color: COLORS.white, fontWeight: "700", fontSize: 13 },
  memberId: { fontSize: 12, color: COLORS.body, marginTop: 12 },

  statsRow: {
    flexDirection: "row",
    gap: 12,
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
    paddingVertical: 14,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.ink,
    marginTop: 6,
  },
  statLabel: { fontSize: 11, color: COLORS.body, marginTop: 2 },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.ink,
    marginHorizontal: 20,
    marginTop: 22,
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  action: { alignItems: "center", width: (width - 40) / 4 - 6 },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: COLORS.brandLight,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.ink,
    marginTop: 8,
  },
});
