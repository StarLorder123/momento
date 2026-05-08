import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Momento | 步迹",
  description: "Every Goal, An Evolution - 每个目标，都是一次进化",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
