import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
  Dimensions,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../constants/config";

const { width } = Dimensions.get("window");
const WAVE_HEIGHT = 210;

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!isEmail(email.trim())) e.email = "Enter a valid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "At least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // static for now: a valid email and 6+ character password goes to Home
  const handleLogin = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace("/(tabs)");
    }, 900);
  };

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
            viewBox="0 0 400 210"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 0 H400 V110 C370 150 340 175 310 120 C285 75 265 70 240 115 C215 160 190 175 165 120 C140 65 110 60 85 115 C60 170 25 160 0 120 Z"
              fill={COLORS.brand}
            />
            <Path
              d="M0 0 H400 V70 C360 100 330 120 300 80 C270 40 250 45 225 85 C200 125 170 130 145 85 C120 40 90 40 65 80 C40 120 15 110 0 90 Z"
              fill={COLORS.brandDark}
              opacity={0.55}
            />
          </Svg>
        </View>

        {/* Logo + title */}
        <View style={styles.brandBox}>
          <View style={styles.logoBadge}>
            <Ionicons name="school" size={38} color={COLORS.brand} />
          </View>
          <Text style={styles.logo}>
            Arthvix<Text style={styles.dot}>.</Text>
          </Text>
          <Text style={styles.appTitle}>Member App</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={[styles.inputWrap, errors.email && styles.inputError]}>
            <Ionicons name="person-outline" size={20} color={COLORS.brand} />
            <TextInput
              style={styles.input}
              placeholder="Email address"
              placeholderTextColor="#94a3b8"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
            />
          </View>
          {errors.email ? (
            <Text style={styles.errorText}>{errors.email}</Text>
          ) : null}

          <View
            style={[
              styles.inputWrap,
              { marginTop: 16 },
              errors.password && styles.inputError,
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={COLORS.brand}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#94a3b8"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              onSubmitEditing={handleLogin}
              returnKeyType="go"
            />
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
          </View>
          {errors.password ? (
            <Text style={styles.errorText}>{errors.password}</Text>
          ) : null}

          {/* Remember me */}
          <TouchableOpacity
            style={styles.rememberRow}
            onPress={() => setRemember((r) => !r)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={remember ? "checkmark-circle" : "ellipse-outline"}
              size={22}
              color={COLORS.brand}
            />
            <Text style={styles.rememberText}>Remember me</Text>
          </TouchableOpacity>

          {/* Login */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.forgotBox}
            onPress={() =>
              Alert.alert(
                "Forgot password?",
                "Please contact your admin to reset your password.",
              )
            }
          >
            <Text style={styles.forgot}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footerBox}>
          <Text style={styles.footerText}>
            New to Arthvix?{" "}
            <Text
              style={styles.footerLink}
              onPress={() => router.push("/register")}
            >
              Click Here
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.white },
  container: { flexGrow: 1, backgroundColor: COLORS.white },

  waveBox: { height: WAVE_HEIGHT },

  brandBox: { alignItems: "center", marginTop: -50 },
  logoBadge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: COLORS.brandLight,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  logo: { fontSize: 30, fontWeight: "800", color: COLORS.brand, marginTop: 10 },
  dot: { color: COLORS.brandDark },
  appTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.brandDark,
    marginTop: 14,
  },

  form: { paddingHorizontal: 28, marginTop: 30 },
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

  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
  },
  rememberText: { fontSize: 14, color: COLORS.brandDark },

  button: {
    backgroundColor: COLORS.brand,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 24,
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: COLORS.white, fontSize: 17, fontWeight: "700" },

  forgotBox: { alignSelf: "flex-end", marginTop: 14 },
  forgot: { fontSize: 13, color: COLORS.brandDark },

  footerBox: { alignItems: "center", marginTop: 60, paddingBottom: 30 },
  footerText: { fontSize: 14, color: COLORS.body },
  footerLink: { color: COLORS.brand, fontWeight: "700" },
});
