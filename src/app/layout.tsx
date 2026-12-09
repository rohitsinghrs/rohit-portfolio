import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohit Singh | Developer & AI Enthusiast",
  description:
    "Rohit Singh — Computer Science student exploring full-stack development, artificial intelligence, machine learning, and Green AI research.",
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