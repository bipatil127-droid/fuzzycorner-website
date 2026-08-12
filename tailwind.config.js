/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F8F3EA",
          soft: "#FBF8F2",
          deep: "#F0E8D8",
        },
        sand: {
          DEFAULT: "#EEE3CE",
          light: "#F3EADA",
          dark: "#E2D3B4",
        },
        cocoa: {
          DEFAULT: "#3B2A20",
          light: "#5C4534",
          soft: "#7A6350",
          faint: "#9C8873",
        },
        wine: {
          DEFAULT: "#7A2331",
          light: "#9C3B49",
          dark: "#571622",
          50: "#FBEEEF",
        },
        gilt: {
          DEFAULT: "#A9834B",
          light: "#C9A876",
          dark: "#8A6A38",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Manrope'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
        card: "1.5rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(59, 42, 32, 0.06), 0 10px 30px -10px rgba(59, 42, 32, 0.12)",
        lift: "0 8px 24px -8px rgba(59, 42, 32, 0.22)",
        ring: "inset 0 0 0 1px rgba(169, 131, 75, 0.25)",
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        bloom: {
          "0%": { opacity: "0", transform: "scale(0.94)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        fadeIn: "fadeIn 0.6s ease both",
        bloom: "bloom 0.6s cubic-bezier(0.16,1,0.3,1) both",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
