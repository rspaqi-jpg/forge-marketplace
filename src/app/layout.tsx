import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "MODIX — Creator Marketplace",
  description: "MODIX — Modern Digital Exchange. A marketplace for services, creators, digital products and commerce."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}