import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://security-test-2026.vercel.app"),
  title: "セキュリティ意識テスト 2026",
  description: "あなたのセキュリティ意識を50問で診断。フィジカル防犯・デジタル・海外旅行・詐欺対策・職場セキュリティの5カテゴリで判定。",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "セキュリティ意識テスト 2026",
    description: "あなたのセキュリティ意識を50問で診断。偏差値・ランク・弱点を判定。",
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "セキュリティ意識テスト 2026",
    description: "あなたのセキュリティ意識を50問で診断。偏差値・ランク・弱点を判定。",
    images: ["/ogp.png"],
  },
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
