import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Upstash Docs Library",
  description: "A modern documentation library to search and track the docs you like.",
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
