/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: {
            50: "#FEF2F3",
            100: "#FCE6E8",
            200: "#F9CBD0",
            300: "#F4A5AB",
            400: "#EC6F79",
            500: "#E03A4A",
            600: "#CE1126",
            700: "#A80E20",
            800: "#880C1B",
            900: "#6F0A18",
          },
          green: {
            50: "#EDFBF1",
            100: "#D6F6E1",
            200: "#AEECC7",
            300: "#79DDA6",
            400: "#3FC87F",
            500: "#1AAB60",
            600: "#0E8D4C",
            700: "#00732F",
            800: "#005C27",
            900: "#044A23",
          },
        },
        black: "#0A0F0C",
        ink: "#0F1A14",
        surface: "#F8FAFC",
        dark: "#07110C",
        dark2: "#0B1A12",
        cream: "#FBFDFB",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "80rem" },
      spacing: {
        "4.5": "1.125rem",
        "5.5": "1.375rem",
        "18": "4.5rem",
        "88": "22rem",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 12px -2px rgba(10,15,12,0.08), 0 4px 24px -8px rgba(10,15,12,0.08)",
        lift: "0 12px 32px -12px rgba(10,15,12,0.18), 0 4px 16px -8px rgba(10,15,12,0.12)",
        glowGreen: "0 0 0 1px rgba(0,115,47,0.10), 0 8px 32px -8px rgba(0,115,47,0.35)",
        glowRed: "0 0 0 1px rgba(206,17,38,0.10), 0 8px 32px -8px rgba(206,17,38,0.35)",
        premium: "0 1px 2px rgba(10,15,12,0.04), 0 4px 12px -2px rgba(10,15,12,0.06), 0 12px 40px -8px rgba(10,15,12,0.10)",
        "premium-lg": "0 2px 4px rgba(10,15,12,0.04), 0 8px 24px -4px rgba(10,15,12,0.08), 0 24px 64px -12px rgba(10,15,12,0.14)",
        "mega-menu": "0 4px 6px -1px rgba(10,15,12,0.05), 0 20px 50px -12px rgba(10,15,12,0.18), 0 0 0 1px rgba(10,15,12,0.04)",
      },
      backgroundImage: {
        "uae-red-gradient": "linear-gradient(135deg, #E03A4A 0%, #CE1126 55%, #A80E20 100%)",
        "uae-green-gradient": "linear-gradient(135deg, #1AAB60 0%, #00732F 55%, #005C27 100%)",
        "uae-dark-gradient": "radial-gradient(1200px 600px at 20% -10%, rgba(0,115,47,0.22), transparent 60%), radial-gradient(1000px 500px at 110% 10%, rgba(206,17,38,0.16), transparent 55%), linear-gradient(180deg, #07110C 0%, #0B1A12 100%)",
        "uae-flag-gradient": "linear-gradient(90deg, #CE1126 0%, #A80E20 28%, #000000 28%, #000000 33%, #FFFFFF 33%, #FFFFFF 66%, #00732F 66%, #005C27 100%)",
        "mega-menu-bg": "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(251,253,251,0.97) 100%)",
        "mega-glow-green": "radial-gradient(ellipse 600px 300px at 10% 0%, rgba(0,115,47,0.06), transparent 70%)",
        "mega-glow-red": "radial-gradient(ellipse 400px 250px at 90% 100%, rgba(206,17,38,0.04), transparent 70%)",
        "hero-glow-green": "radial-gradient(800px 400px at 20% 30%, rgba(0,115,47,0.18), transparent 70%)",
        "hero-glow-red": "radial-gradient(600px 350px at 85% 70%, rgba(206,17,38,0.12), transparent 70%)",
        "card-shine": "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
      },
      keyframes: {
        "wave-x": {
          "0%, 100%": { transform: "translateX(-1.5%) skewX(0deg)" },
          "50%": { transform: "translateX(1.5%) skewX(1.2deg)" },
        },
        "wave-y": {
          "0%, 100%": { transform: "translateY(0) rotate(0.001deg)" },
          "50%": { transform: "translateY(-2%) rotate(-1.2deg)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        "wave-x": "wave-x 7s ease-in-out infinite",
        "wave-y": "wave-y 5s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease-in-out infinite",
        "float-y": "float-y 4s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
      },
      transitionDuration: {
        "250": "250ms",
        "350": "350ms",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
    },
  },
  plugins: [],
};
