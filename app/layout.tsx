import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "セキュリティ意識テスト 2026",
  description: "あなたのセキュリティ意識を50問で診断。フィジカル防犯・デジタル・海外旅行・詐欺対策・職場セキュリティの5カテゴリで判定。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
