import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "FORGE — Creator Marketplace",
  description: "A marketplace for independent creators, custom apparel and digital goods."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}