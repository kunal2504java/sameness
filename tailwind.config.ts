import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#E7E9E0",
        toner: "#1B1A17",
        ditto: "#574A9E",
        "ditto-2": "#8A7FC4",
        "reg-red": "#C8412B",
        grid: "#C9CCC0",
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
