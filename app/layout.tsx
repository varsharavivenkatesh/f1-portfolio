import type { Metadata, Viewport } from "next";
import "@fontsource/big-shoulders-display/700";
import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "@fontsource/space-grotesk/400";
import "@fontsource/space-grotesk/500";
import "@fontsource/space-grotesk/700";
import "@fontsource/jetbrains-mono/400";
import "@fontsource/jetbrains-mono/600";
import "./globals.css";

export const metadata: Metadata = {
  title: "Varsha Ravivenkatesh · #07",
  description:
    "Varsha Ravivenkatesh — Computer Science Honors student at Iowa State building full-stack and AI products. Lights out and away we go.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07070b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="carbon-bg">{children}</body>
    </html>
  );
}
