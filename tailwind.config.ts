import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { forge: { bg: "#090b0e", panel: "#11151a", line: "#242b33", lime: "#c6f36b" } }, boxShadow: { glow: "0 0 50px rgba(198,243,107,.12)" } } },
  plugins: []
};
export default config;