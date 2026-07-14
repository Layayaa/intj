import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INTJ 成长地图 · 从低阶到高阶",
  description:
    "INTJ 不是标签，是一段没走完的成长。用心理学重新理解 INTJ 从低阶到高阶的路径。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
