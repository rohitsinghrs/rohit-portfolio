
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohit Singh | Software Developer & AI Engineer",
  description:
    "Portfolio of Rohit Singh - Software Developer, AI Engineer and Computer Science Engineering student building intelligent digital solutions.",
  keywords: [
    "Rohit Singh",
    "Software Developer",
    "AI Engineer",
    "Next.js",
    "Machine Learning",
    "Data Engineering",
  ],
  authors: [{ name: "Rohit Singh" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
