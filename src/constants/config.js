// Your phone and Mac must be on the same Wi-Fi.
export const BASE_URL = "http://192.168.0.189:5001";
export const API_URL = `${BASE_URL}/api`;

// turn "/uploads/abc.webp" into a full image URL
export const imageUrl = (path) => (path ? `${BASE_URL}${path}` : null);

export const COLORS = {
  brand: "#0f766e", // deep teal
  brandDark: "#115e59",
  brandLight: "#ccfbf1",
  ink: "#0f172a",
  body: "#64748b",
  line: "#e2e8f0",
  page: "#f8fafc",
  white: "#ffffff",
  danger: "#dc2626",
  success: "#16a34a",
};
