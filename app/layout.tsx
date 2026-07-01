import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nobody Base Work",
  description: "Local-first foundation for lightweight business and AI workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
