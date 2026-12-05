import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { COLORS } from "../constants/config";
import { packages } from "../constants/mockData";

const { width } = Dimensions.get("window");
const WAVE_HEIGHT = 150;

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    password: "",
    referralCode: "",
  });
  const [pkg, setPkg] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const setField = (key, value) => {
    setForm({ ...form, [key]: value });
    if (errors[key]) setErrors({ ...errors, [key]: null });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!isEmail(form.email.trim()))
      e.email = "Enter a valid email address";
    if (!/^[0-9]{10}$/.test(form.phone))
      e.phone = "Enter a 10-digit phone number";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "At least 6 characters";
    if (!pkg) e.pkg = "Please select a package";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // static for now: shows a success message and goes back to Login
  const handleRegister = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        "Registration successful",
        `Welcome to Arthvix, ${form.name.trim()}! Please log in.`,
        [{ text: "OK", onPress: () => router.replace("/") }],
      );
    }, 900);
  };

  const field = (key, icon, placeholder, { right, ...inputProps } = {}) => (
    <View style={{ marginTop: 14 }}>
      <View style={[styles.inputWrap, errors[key] && styles.inputError]}>
        <Ionicons name={icon} size={20} color={COLORS.brand} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#94a3b8"
          value={form[key]}
          onChangeText={(t) => setField(key, t)}
          {...inputProps}
        />
        {right}
      </View>
      {errors[key] ? <Text style={styles.errorText}>{errors[key]}</Text> : null}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Wave header */}
        <View style={styles.waveBox}>
          <Svg
            width={width}
            height={WAVE_HEIGHT}
            viewBox="0 0 400 150"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 0 H400 V85 C370 115 340 130 310 90 C285 55 265 52 240 88 C215 124 190 132 165 90 C140 48 110 45 85 85 C60 125 25 118 0 90 Z"
              fill={COLORS.brand}
            />
            <Path
              d="M0 0 H400 V50 C360 75 330 90 300 58 C270 28 250 32 225 62 C200 92 170 96 145 62 C120 30 90 30 65 58 C40 88 15 80 0 65 Z"
              fill={COLORS.brandDark}
              opacity={0.55}
            />
          </Svg>

          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
            hitSlop={10}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.titleBox}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>
            Join Arthvix and start learning today
          </Text>
        </View>

        <View style={styles.form}>
          {field("name", "person-outline", "Full name", {
            autoCapitalize: "words",
          })}

          {field("email", "mail-outline", "Email address", {
            keyboardType: "email-address",
            autoCapitalize: "none",
            autoCorrect: false,
          })}

          {field("phone", "call-outline", "10-digit phone number", {
            keyboardType: "number-pad",
            maxLength: 10,
          })}

          {field("state", "location-outline", "State", {
            autoCapitalize: "words",
          })}

          {field(
            "password",
            "lock-closed-outline",
            "Password (min 6 characters)",
            {
              secureTextEntry: !showPassword,
              autoCapitalize: "none",
              right: (
                <TouchableOpacity
                  onPress={() => setShowPassword((s) => !s)}
                  hitSlop={10}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={COLORS.body}
                  />
                </TouchableOpacity>
              ),
            },
          )}

          {/* Package picker */}
          <View style={{ marginTop: 14 }}>
            <TouchableOpacity
              style={[styles.inputWrap, errors.pkg && styles.inputError]}
              onPress={() => setPickerOpen(true)}
              activeOpacity={0.8}
            >
              <Ionicons name="cube-outline" size={20} color={COLORS.brand} />
              <Text style={[styles.pickerText, !pkg && styles.placeholder]}>
                {pkg
                  ? `${pkg.name} - ₹${pkg.price.toLocaleString("en-IN")}`
                  : "Select package"}
              </Text>
              <Ionicons name="chevron-down" size={18} color={COLORS.body} />
            </TouchableOpacity>
            {errors.pkg ? (
              <Text style={styles.errorText}>{errors.pkg}</Text>
            ) : null}
          </View>

          {/* Referral code (optional) */}
          <View style={{ marginTop: 14 }}>
            <View style={styles.inputWrap}>
              <Ionicons name="gift-outline" size={20} color={COLORS.brand} />
              <TextInput
                style={styles.input}
                placeholder="Referral code (optional)"
                placeholderTextColor="#94a3b8"
                autoCapitalize="characters"
                autoCorrect={false}
                value={form.referralCode}
                onChangeText={(t) => setField("referralCode", t.toUpperCase())}
              />
            </View>
            <Text style={styles.hint}>
              Leave empty if you don't have one. You will be placed under the
              admin.
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.buttonText}>Register</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footerBox}>
          <Text style={styles.footerText}>
            Already have an account?{" "}
            <Text style={styles.footerLink} onPress={() => router.back()}>
              Login
            </Text>
          </Text>
        </View>
      </ScrollView>

      {/* Package picker sheet */}
      <Modal
        visible={pickerOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPickerOpen(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setPickerOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Select package</Text>

            {packages.map((p) => {
              const selected = pkg && pkg.id === p.id;
              return (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.option, selected && styles.optionOn]}
                  onPress={() => {
                    setPkg(p);
                    if (errors.pkg) setErrors({ ...errors, pkg: null });
                    setPickerOpen(false);
                  }}
                  activeOpacity={0.8}
                >
                  <View>
                    <Text style={styles.optionName}>{p.name}</Text>
                    <Text style={styles.optionPrice}>
                      ₹{p.price.toLocaleString("en-IN")}
                    </Text>
                  </View>
                  {selected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={COLORS.brand}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.white },
  container: { flexGrow: 1, backgroundColor: COLORS.white, paddingBottom: 30 },

  waveBox: { height: WAVE_HEIGHT },
  backBtn: {
    position: "absolute",
    top: 54,
    left: 20,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  titleBox: { paddingHorizontal: 28, marginTop: 6 },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.brandDark },
  subtitle: { fontSize: 14, color: COLORS.body, marginTop: 4 },

  form: { paddingHorizontal: 28, marginTop: 8 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    paddingHorizontal: 14,
  },
  inputError: { borderColor: COLORS.danger },
  input: { flex: 1, paddingVertical: 14, fontSize: 15, color: COLORS.ink },
  errorText: { color: COLORS.danger, fontSize: 12, marginTop: 5 },
  hint: { fontSize: 12, color: COLORS.body, marginTop: 6 },

  pickerText: { flex: 1, paddingVertical: 14, fontSize: 15, color: COLORS.ink },
  placeholder: { color: "#94a3b8" },

  button: {
    backgroundColor: COLORS.brand,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 26,
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: COLORS.white, fontSize: 17, fontWeight: "700" },

  footerBox: { alignItems: "center", marginTop: 24 },
  footerText: { fontSize: 14, color: COLORS.body },
  footerLink: { color: COLORS.brand, fontWeight: "700" },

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
    paddingBottom: 36,
  },
  sheetHandle: {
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
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
  },
  optionOn: { borderColor: COLORS.brand, backgroundColor: COLORS.page },
  optionName: { fontSize: 16, fontWeight: "700", color: COLORS.ink },
  optionPrice: { fontSize: 14, color: COLORS.success, marginTop: 2 },
});
