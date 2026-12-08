/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "rgba(17, 19, 23, 0.12)",
        input: "rgba(17, 19, 23, 0.15)",
        ring: "#111317",
        background: "#FBFBFC",
        foreground: "#111317",
        surface: "#F4F5F7",
        primary: {
          DEFAULT: "#111317",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#F4F5F7",
          foreground: "#111317",
        },
        muted: {
          DEFAULT: "#F4F5F7",
          foreground: "#555B68",
        },
        accent: {
          DEFAULT: "#F0F4F8",
          foreground: "#111317",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#111317",
        },
      },
      fontFamily: {
        serif: ["'Outfit'", "-apple-system", "sans-serif"],
        sans: ["'DM Sans'", "-apple-system", "sans-serif"],
        mono: ["'Space Grotesk'", "monospace"],
      },
      borderRadius: {
        lg: "18px",
        md: "12px",
        sm: "8px",
      },
      boxShadow: {
        subtle: "0 4px 20px rgba(0, 0, 0, 0.04)",
        elevated: "0 16px 40px rgba(0, 0, 0, 0.07)",
        cardHover: "0 20px 45px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
