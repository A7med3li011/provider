// Brand Configuration
export const BRAND = {
  name: "Astra Code",
  logo: "/logo.png", // Place your logo in the public folder
  logoLight: "/logo-light.png", // Optional: light version for dark backgrounds
  logoDark: "/logo-dark.png", // Optional: dark version for light backgrounds
};

// Main Brand Colors
export const COLORS = {
  // Primary colors
  primary: {
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6", // Main primary
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
  },

  // Secondary/Accent colors
  accent: {
    50: "#faf5ff",
    100: "#f3e8ff",
    200: "#e9d5ff",
    300: "#d8b4fe",
    400: "#c084fc",
    500: "#a855f7", // Main accent
    600: "#9333ea",
    700: "#7e22ce",
    800: "#6b21a8",
    900: "#581c87",
  },

  // Dark theme colors
  dark: {
    900: "#0f172a", // Darkest background
    800: "#1e293b",
    700: "#334155",
    600: "#475569",
    500: "#64748b",
  },

  // Success, Warning, Error
  success: "#10b981",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#3b82f6",
};

// Gradient presets
export const GRADIENTS = {
  primary: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
  accent: "linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)",
  dark: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
  hero: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  aurora: "linear-gradient(135deg, #3b82f6 0%, #a855f7 50%, #ec4899 100%)",
};
