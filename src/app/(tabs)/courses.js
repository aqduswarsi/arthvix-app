import { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/config";
import { member } from "../../constants/mockData";

// dummy courses: "level" is the package needed to open the course
const COURSES = [
  {
    id: "1",
    title: "Canva Mastery",
    category: "Design",
    level: "Silver",
    lectures: 18,
    duration: "4h 20m",
    icon: "color-palette-outline",
  },
  {
    id: "2",
    title: "Digital Marketing Basics",
    category: "Marketing",
    level: "Silver",
    lectures: 24,
    duration: "6h 30m",
    icon: "megaphone-outline",
  },
  {
    id: "3",
    title: "Social Media Growth",
    category: "Marketing",
    level: "Gold",
    lectures: 20,
    duration: "5h 10m",
    icon: "trending-up-outline",
  },
  {
    id: "4",
    title: "Video Editing Masterclass",
    category: "Design",
    level: "Gold",
    lectures: 32,
    duration: "9h 10m",
    icon: "videocam-outline",
  },
  {
    id: "5",
    title: "Freelancing Roadmap",
    category: "Career",
    level: "Gold",
    lectures: 14,
    duration: "3h 40m",
    icon: "briefcase-outline",
  },
  {
    id: "6",
    title: "Stock Market Fundamentals",
    category: "Finance",
    level: "Diamond",
    lectures: 28,
    duration: "8h 00m",
    icon: "stats-chart-outline",
  },
  {
    id: "7",
    title: "Build Your Online Brand",
    category: "Career",
    level: "Diamond",
    lectures: 22,
    duration: "6h 00m",
    icon: "rocket-outline",
  },
];

const RANK = { Silver: 1, Gold: 2, Diamond: 3 };
const GRADIENTS = {
  Silver: ["#475569", "#94a3b8"],
  Gold: ["#b45309", "#f59e0b"],
  Diamond: ["#0f766e", "#14b8a6"],
};
const CATEGORIES = ["All", "Design", "Marketing", "Career", "Finance"];

export default function Courses() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState("mine"); // "mine" | "all"
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const myRank = RANK[member.packageName] || 1;
  const isOpen = (c) => RANK[c.level] <= myRank;

  const list = useMemo(
    () =>
      COURSES.filter((c) => (tab === "mine" ? isOpen(c) : true))
        .filter((c) => category === "All" || c.category === category)
        .filter((c) =>
          c.title.toLowerCase().includes(query.trim().toLowerCase()),
        ),
    [tab, category, query],
  );

  const openCourse = (c) => {
        if (isOpen(c)) {
          router.push({
            pathname: "/course/[id]",
            params: {
              id: c.id,
              title: c.title,
              category: c.category,
              level: c.level,
              lectures: c.lectures,
              duration: c.duration,
              icon: c.icon,
            },
          });
        } else {
          Alert.alert(
            "Course locked",
            `This course is part of the ${c.level} package. Ask your admin to upgrade your plan.`,
          );
        }
  };

  return (
    <View style={styles.flex}>
      <LinearGradient
        colors={[COLORS.brandDark, COLORS.brand]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Text style={styles.title}>Courses</Text>
        <Text style={styles.sub}>
          Your plan: {member.packageName} · {COURSES.filter(isOpen).length}{" "}
          courses unlocked
        </Text>

        <View style={styles.search}>
          <Ionicons name="search-outline" size={18} color={COLORS.body} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search courses"
            placeholderTextColor="#94a3b8"
            value={query}
            onChangeText={setQuery}
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery("")} hitSlop={10}>
              <Ionicons name="close-circle" size={18} color={COLORS.body} />
            </TouchableOpacity>
          ) : null}
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* My Courses / All Courses */}
        <View style={styles.segment}>
          {[
            { key: "mine", label: "My Courses" },
            { key: "all", label: "All Courses" },
          ].map((s) => (
            <TouchableOpacity
              key={s.key}
              style={[styles.segBtn, tab === s.key && styles.segBtnOn]}
              onPress={() => setTab(s.key)}
              activeOpacity={0.85}
            >
              <Text style={[styles.segText, tab === s.key && styles.segTextOn]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {CATEGORIES.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.chip, category === c && styles.chipOn]}
              onPress={() => setCategory(c)}
              activeOpacity={0.85}
            >
              <Text
                style={[styles.chipText, category === c && styles.chipTextOn]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Course cards */}
        {list.map((c) => {
          const open = isOpen(c);
          return (
            <TouchableOpacity
              key={c.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => openCourse(c)}
            >
              <LinearGradient
                colors={GRADIENTS[c.level]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.banner}
              >
                <View style={styles.bannerCircle} />
                <Ionicons
                  name={c.icon}
                  size={44}
                  color="rgba(255,255,255,0.9)"
                />
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>{c.level}</Text>
                </View>
                {!open && (
                  <View style={styles.lockOverlay}>
                    <Ionicons
                      name="lock-closed"
                      size={26}
                      color={COLORS.white}
                    />
                  </View>
                )}
              </LinearGradient>

              <View style={styles.cardBody}>
                <Text style={styles.category}>{c.category}</Text>
                <Text style={styles.courseTitle}>{c.title}</Text>
                <View style={styles.metaRow}>
                  <Ionicons
                    name="play-circle-outline"
                    size={15}
                    color={COLORS.body}
                  />
                  <Text style={styles.meta}>{c.lectures} lectures</Text>
                  <Ionicons name="time-outline" size={15} color={COLORS.body} />
                  <Text style={styles.meta}>{c.duration}</Text>
                </View>

                <View style={[styles.action, !open && styles.actionLocked]}>
                  <Ionicons
                    name={open ? "play" : "lock-closed-outline"}
                    size={14}
                    color={open ? COLORS.white : COLORS.body}
                  />
                  <Text
                    style={[styles.actionText, !open && { color: COLORS.body }]}
                  >
                    {open ? "Start learning" : `Unlock with ${c.level}`}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        {list.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="book-outline" size={40} color="#cbd5e1" />
            <Text style={styles.emptyText}>No courses found</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.page },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.white },
  sub: { fontSize: 13, color: COLORS.brandLight, marginTop: 4 },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 16,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.ink,
  },

  segment: {
    flexDirection: "row",
    backgroundColor: "#e2e8f0",
    borderRadius: 12,
    padding: 4,
    marginHorizontal: 20,
    marginTop: 18,
  },
  segBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: "center",
  },
  segBtnOn: { backgroundColor: COLORS.white },
  segText: { fontSize: 14, fontWeight: "600", color: COLORS.body },
  segTextOn: { color: COLORS.brand, fontWeight: "800" },

  chips: { paddingHorizontal: 20, gap: 8, paddingVertical: 14 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  chipOn: { backgroundColor: COLORS.brand, borderColor: COLORS.brand },
  chipText: { fontSize: 13, fontWeight: "600", color: COLORS.body },
  chipTextOn: { color: COLORS.white },

  card: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: "hidden",
  },
  banner: {
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  bannerCircle: {
    position: "absolute",
    right: -30,
    top: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.14)",
  },
  levelBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(0,0,0,0.28)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: { color: COLORS.white, fontSize: 11, fontWeight: "700" },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15,23,42,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },

  cardBody: { padding: 16 },
  category: { fontSize: 12, fontWeight: "700", color: COLORS.brand },
  courseTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.ink,
    marginTop: 3,
  },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 8 },
  meta: { fontSize: 12, color: COLORS.body, marginRight: 8 },

  action: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.brand,
    borderRadius: 10,
    paddingVertical: 11,
    marginTop: 14,
  },
  actionLocked: { backgroundColor: "#f1f5f9" },
  actionText: { color: COLORS.white, fontWeight: "700", fontSize: 14 },

  empty: { alignItems: "center", marginTop: 50 },
  emptyText: { color: COLORS.body, marginTop: 10, fontSize: 15 },
});
