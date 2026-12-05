import { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/config";

const GRADIENTS = {
  Silver: ["#475569", "#94a3b8"],
  Gold: ["#b45309", "#f59e0b"],
  Diamond: ["#0f766e", "#14b8a6"],
};

const TOPICS = [
  "Introduction",
  "Getting started",
  "Core concepts",
  "Hands-on practice",
  "Tips and tricks",
  "Common mistakes",
  "Real examples",
  "Project work",
  "Advanced techniques",
  "Final assessment",
];

export default function CourseDetail() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { title, category, level, lectures, duration, icon } =
    useLocalSearchParams();

  const total = parseInt(lectures, 10) || 10;

  // static lecture list built from the lecture count
  const list = useMemo(
    () =>
      Array.from({ length: total }, (_, i) => ({
        id: i + 1,
        title: `${TOPICS[i % TOPICS.length]}`,
        minutes: 6 + ((i * 5) % 11),
      })),
    [total],
  );

  // first 3 lectures are already done in this demo
  const [done, setDone] = useState([1, 2, 3].filter((n) => n <= total));
  const [current, setCurrent] = useState(Math.min(4, total));
  const [playing, setPlaying] = useState(false);

  const percent = Math.round((done.length / total) * 100);
  const lecture = list.find((l) => l.id === current) || list[0];
  const isDone = done.includes(current);

  const selectLecture = (n) => {
    setCurrent(n);
    setPlaying(true);
  };

  const toggleComplete = () => {
    if (isDone) {
      setDone(done.filter((n) => n !== current));
    } else {
      setDone([...done, current]);
      if (current < total) setCurrent(current + 1);
    }
    setPlaying(false);
  };

  return (
    <View style={styles.flex}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <LinearGradient
          colors={GRADIENTS[level] || GRADIENTS.Diamond}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 12 }]}
        >
          <View style={styles.circle} />
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
            hitSlop={10}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>

          <View style={styles.headerIcon}>
            <Ionicons
              name={icon || "book-outline"}
              size={34}
              color="rgba(255,255,255,0.95)"
            />
          </View>
          <Text style={styles.category}>
            {category} · {level}
          </Text>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.metaRow}>
            <Ionicons
              name="play-circle-outline"
              size={15}
              color={COLORS.white}
            />
            <Text style={styles.meta}>{total} lectures</Text>
            <Ionicons name="time-outline" size={15} color={COLORS.white} />
            <Text style={styles.meta}>{duration}</Text>
          </View>
        </LinearGradient>

        {/* Player */}
        <View style={styles.playerCard}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setPlaying((p) => !p)}
            style={styles.player}
          >
            <View style={styles.playBtn}>
              <Ionicons
                name={playing ? "pause" : "play"}
                size={30}
                color={COLORS.white}
              />
            </View>
            <Text style={styles.playerHint}>
              {playing ? "Playing (demo)" : "Tap to play (demo)"}
            </Text>
          </TouchableOpacity>

          <View style={styles.nowRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.nowLabel}>Lecture {lecture.id}</Text>
              <Text style={styles.nowTitle}>{lecture.title}</Text>
            </View>
            <TouchableOpacity
              style={[styles.completeBtn, isDone && styles.completeBtnOn]}
              onPress={toggleComplete}
              activeOpacity={0.85}
            >
              <Ionicons
                name={isDone ? "checkmark-circle" : "checkmark-circle-outline"}
                size={17}
                color={isDone ? COLORS.white : COLORS.brand}
              />
              <Text
                style={[styles.completeText, isDone && { color: COLORS.white }]}
              >
                {isDone ? "Completed" : "Mark complete"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <Text style={styles.progressTitle}>Your progress</Text>
            <Text style={styles.progressPercent}>{percent}%</Text>
          </View>
          <View style={styles.bar}>
            <View style={[styles.barFill, { width: `${percent}%` }]} />
          </View>
          <Text style={styles.progressSub}>
            {done.length} of {total} lectures completed
          </Text>
        </View>

        {/* About */}
        <Text style={styles.section}>About this course</Text>
        <Text style={styles.about}>
          Learn step by step with short, practical lectures. Watch at your own
          pace, mark each lecture as complete, and track your progress as you
          go.
        </Text>

        {/* Lectures */}
        <Text style={styles.section}>Lectures</Text>
        <View style={styles.group}>
          {list.map((l, i) => {
            const completed = done.includes(l.id);
            const active = l.id === current;
            return (
              <TouchableOpacity
                key={l.id}
                style={[
                  styles.lecRow,
                  i > 0 && styles.lecBorder,
                  active && styles.lecActive,
                ]}
                onPress={() => selectLecture(l.id)}
                activeOpacity={0.75}
              >
                <View
                  style={[
                    styles.lecNum,
                    completed && { backgroundColor: COLORS.success },
                    active && !completed && { backgroundColor: COLORS.brand },
                  ]}
                >
                  {completed ? (
                    <Ionicons name="checkmark" size={16} color={COLORS.white} />
                  ) : active ? (
                    <Ionicons name="play" size={13} color={COLORS.white} />
                  ) : (
                    <Text style={styles.lecNumText}>{l.id}</Text>
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.lecTitle}>{l.title}</Text>
                  <Text style={styles.lecSub}>{l.minutes} min</Text>
                </View>
                <Ionicons
                  name="play-circle-outline"
                  size={22}
                  color="#94a3b8"
                />
              </TouchableOpacity>
            );
          })}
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
    overflow: "hidden",
  },
  circle: {
    position: "absolute",
    right: -40,
    top: -30,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },
  category: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.85)",
    marginTop: 14,
  },
  title: { fontSize: 24, fontWeight: "800", color: COLORS.white, marginTop: 4 },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  meta: { fontSize: 13, color: COLORS.white, marginRight: 10 },

  playerCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: -50,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  player: {
    height: 170,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
  },
  playBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  playerHint: { color: "#94a3b8", fontSize: 12, marginTop: 10 },
  nowRow: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  nowLabel: { fontSize: 12, color: COLORS.body },
  nowTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.ink,
    marginTop: 2,
  },
  completeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1.5,
    borderColor: COLORS.brand,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
  },
  completeBtnOn: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  completeText: { fontSize: 12, fontWeight: "800", color: COLORS.brand },

  progressCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 16,
  },
  progressTop: { flexDirection: "row", justifyContent: "space-between" },
  progressTitle: { fontSize: 14, fontWeight: "800", color: COLORS.ink },
  progressPercent: { fontSize: 14, fontWeight: "800", color: COLORS.brand },
  bar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.line,
    marginTop: 10,
    overflow: "hidden",
  },
  barFill: { height: 8, borderRadius: 4, backgroundColor: COLORS.brand },
  progressSub: { fontSize: 12, color: COLORS.body, marginTop: 8 },

  section: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.ink,
    marginHorizontal: 20,
    marginTop: 22,
    marginBottom: 10,
  },
  about: {
    fontSize: 14,
    color: COLORS.body,
    lineHeight: 21,
    marginHorizontal: 20,
  },

  group: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: "hidden",
  },
  lecRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  lecBorder: { borderTopWidth: 1, borderTopColor: COLORS.line },
  lecActive: { backgroundColor: "#f0fdfa" },
  lecNum: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.line,
    alignItems: "center",
    justifyContent: "center",
  },
  lecNumText: { fontSize: 13, fontWeight: "800", color: COLORS.body },
  lecTitle: { fontSize: 14, fontWeight: "700", color: COLORS.ink },
  lecSub: { fontSize: 12, color: COLORS.body, marginTop: 2 },
});
