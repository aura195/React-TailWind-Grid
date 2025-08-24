import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Ensure dynamic className values (e.g., from DataGrid column definitions)
  // are included in the final CSS build
  safelist: [
    // Alignment & text utilities commonly used in table columns
    "text-left",
    "text-center",
    "text-right",
    "truncate",
    "whitespace-nowrap",
    "font-medium",
    "font-semibold",
    "text-xs",
    "text-sm",
    "text-base",
    "text-lg",
    // Common widths used in grid/table columns
    "w-12",
    "w-16",
    "w-20",
    "w-24",
    "w-28",
    "w-32",
    "w-36",
    "w-40",
    // Custom color tokens
    "bg-primary", "text-primary", "border-primary", "ring-primary",
    "bg-secondary", "text-secondary", "border-secondary", "ring-secondary", 
    "bg-tertiary", "text-tertiary", "border-tertiary", "ring-tertiary",
    "text-primary-foreground", "text-secondary-foreground", "text-tertiary-foreground",
    // Alternating row colors
    "even:bg-gray-200", "odd:bg-white", "hover:bg-primary-50",
    "dark:even:bg-gray-800", "dark:odd:bg-gray-900", "dark:hover:bg-primary-900/20",
    // Broader patterns for dynamic utilities
    { pattern: /^(w|min-w|max-w|h|min-h|max-h)-(\d+|\[.*\])$/ },
    { pattern: /^(text|bg|border)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|100|200|300|400|500|600|700|800|900)$/ },
    { pattern: /^(text|bg|border)-(primary|secondary|tertiary)(-\d+)?$/ },
    { pattern: /^(even|odd):(bg|text|border)-.+$/ },
    { pattern: /^dark:(even|odd):(bg|text|border)-.+$/ },
    { pattern: /^(justify|items|content)-(start|center|end|between|around)$/ },
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors - main brand color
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
          950: "#172554",
          DEFAULT: "#3b82f6",
          foreground: "#ffffff",
        },
        // Secondary colors - complementary actions
        secondary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0", 
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b", // Main secondary
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
          DEFAULT: "#64748b",
          foreground: "#ffffff",
        },
        // Tertiary colors - accent/highlight
        tertiary: {
          50: "#fdf4ff",
          100: "#fae8ff",
          200: "#f5d0fe",
          300: "#f0abfc",
          400: "#e879f9",
          500: "#d946ef", // Main tertiary
          600: "#c026d3",
          700: "#a21caf",
          800: "#86198f",
          900: "#701a75",
          950: "#4a044e",
          DEFAULT: "#d946ef",
          foreground: "#ffffff",
        },
        // Keep existing colors for compatibility
        background: {
          DEFAULT: "#0B1020",
          light: "#ffffff",
        },
        foreground: {
          DEFAULT: "#111827",
          light: "#111827",
        },
        card: {
          DEFAULT: "#111827",
          light: "#ffffff",
        },
        border: {
          DEFAULT: "#1f2937",
          light: "#e5e7eb",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
