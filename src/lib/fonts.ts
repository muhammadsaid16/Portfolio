// localFont: Clash Display variable (self-hosted, ~29KB woff2 from Fontshare)
import localFont from "next/font/local";

export const clashDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/clash-display.woff2",
      weight: "200 700",
      style: "normal",
    },
  ],
  variable: "--font-clash",
  display: "swap",
  fallback: ["Space Grotesk", "system-ui", "sans-serif"],
  preload: true,
  declarations: [
    { prop: "ascent-override", value: "90%" },
    { prop: "descent-override", value: "22%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});
