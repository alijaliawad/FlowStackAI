import type { Config } from "tailwindcss";

/**
 * Canonical design tokens for FlowStack AI.
 *
 * Source of truth: stitch-screens/design-system-visual-specification_3baf4c48.html
 * Values are lifted VERBATIM from that file's inline `tailwind.config`.
 * Do not invent or alter token values here — update the spec first, then mirror it.
 *
 * Font families point at CSS variables provided by next/font (see app/layout.tsx):
 *   --font-geist-sans -> Geist (from the `geist` package)
 *   --font-hanken     -> Hanken Grotesk (next/font/google)
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "secondary-fixed": "#dbe1ff",
        tertiary: "#000000",
        "surface-dim": "#d8dadc",
        "on-secondary-container": "#fefcff",
        "on-primary-fixed": "#1b1b1b",
        "on-tertiary": "#ffffff",
        "on-surface": "#191c1e",
        "on-background": "#191c1e",
        "on-error": "#ffffff",
        "outline-variant": "#cfc4c5",
        "on-secondary-fixed": "#00174b",
        "inverse-primary": "#c6c6c6",
        "tertiary-container": "#25005a",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-fixed-variant": "#5a00c6",
        primary: "#000000",
        "primary-fixed-dim": "#c6c6c6",
        "on-secondary-fixed-variant": "#003ea7",
        "on-secondary": "#ffffff",
        "surface-container": "#eceef0",
        outline: "#7e7576",
        "surface-container-highest": "#e0e3e5",
        error: "#ba1a1a",
        "surface-tint": "#5e5e5e",
        secondary: "#0051d5",
        "surface-bright": "#f7f9fb",
        "on-surface-variant": "#45464d",
        "on-tertiary-container": "#9863ff",
        "on-tertiary-fixed": "#25005a",
        "inverse-surface": "#2d3133",
        "on-primary": "#ffffff",
        "secondary-container": "#316bf3",
        "on-primary-container": "#848484",
        "surface-container-high": "#e6e8ea",
        "on-error-container": "#93000a",
        "on-primary-fixed-variant": "#474747",
        "error-container": "#ffdad6",
        "secondary-fixed-dim": "#b4c5ff",
        "tertiary-fixed-dim": "#d2bbff",
        "tertiary-fixed": "#eaddff",
        "surface-variant": "#e0e3e5",
        "inverse-on-surface": "#eff1f3",
        "primary-container": "#1b1b1b",
        background: "#f7f9fb",
        "primary-fixed": "#e2e2e2",
        "surface-container-low": "#f2f4f6",
        surface: "#f7f9fb",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
      spacing: {
        gutter: "24px",
        "margin-mobile": "16px",
        base: "4px",
        "margin-desktop": "64px",
        "container-max": "1280px",
      },
      fontFamily: {
        "headline-md": ["var(--font-geist-sans)"],
        "headline-lg-mobile": ["var(--font-geist-sans)"],
        "headline-lg": ["var(--font-geist-sans)"],
        "label-sm": ["var(--font-geist-sans)"],
        "body-lg": ["var(--font-hanken)"],
        "label-xs": ["var(--font-geist-sans)"],
        "headline-xl": ["var(--font-geist-sans)"],
        "body-md": ["var(--font-hanken)"],
      },
      fontSize: {
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-xs": ["10px", { lineHeight: "12px", letterSpacing: "0.1em", fontWeight: "500" }],
        "headline-xl": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
};

export default config;
