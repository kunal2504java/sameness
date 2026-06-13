import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF7",
        toner: "#1B1A17",
        ditto: "#5E4BFF",
        "ditto-2": "#9A8FFF",
        "reg-red": "#FF2E2E",
        grid: "#E8E8E4",
        flash: "#FF4D00",
      },
      fontFamily: {
        display: ["var(--font-zilla)", "Georgia", "serif"],
        body: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
