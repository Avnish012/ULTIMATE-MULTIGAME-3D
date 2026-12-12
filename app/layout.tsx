import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MULTIGAME 3D",
  description: "Discover and play a growing collection of browser games.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
