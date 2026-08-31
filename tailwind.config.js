/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/context/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#15171B",
          soft: "#1D2025",
          light: "#2A2E35",
        },
        bone: {
          DEFAULT: "#F4F1E9",
          dim: "#E8E3D6",
        },
        volt: {
          DEFAULT: "#D6FF3F",
          dim: "#B9E01F",
        },
        brick: {
          DEFAULT: "#C9502F",
        },
      },
      fontFamily: {
        display: ["'Archivo Black'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.28em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        floatY: {
          "0%,100%": { transform: "translateY(0px) rotate(-3deg)" },
          "50%": { transform: "translateY(-14px) rotate(-1deg)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        fadeUp: "fadeUp .8s cubic-bezier(.16,1,.3,1) forwards",
        floatY: "floatY 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
