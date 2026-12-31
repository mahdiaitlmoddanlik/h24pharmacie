import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";

const jakarta = loadPlusJakarta("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const cairo = loadCairo("normal", {
  weights: ["600", "700", "800"],
  subsets: ["arabic"],
});

export const FONT_SANS = jakarta.fontFamily;
export const FONT_ARABIC = cairo.fontFamily;

export const COLORS = {
  bgLight: "#f6f8fb",
  surface: "#ffffff",
  surfaceMuted: "#f1f5f9",
  ink: "#0f172a",
  muted: "#64748b",
  border: "#e2e8f0",

  primary: "#0e9f6e",
  primaryDark: "#047857",
  primaryDeep: "#01473d",
  primaryHero: "#065f46",
  primaryLight: "#d1fae5",
  emeraldGlow: "#34d399",

  accent: "#0ea5e9",
  night: "#4f46e5",
  nightLight: "#e0e7ff",
  day: "#f59e0b",
  dayLight: "#fef3c7",
};

export const FPS = 60;
export const DURATION_IN_FRAMES = 1200; // 20.00 seconds exact
export const WIDTH = 1920;
export const HEIGHT = 1080;
