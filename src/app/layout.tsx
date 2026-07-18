import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "蒼雷新幹線 | Sōrai Shinkansen — 未来の高速鉄道体験",
  description:
    "蒼雷新幹線（Sōrai Shinkansen）は、日本の未来を走る次世代高速鉄道サービスです。最高速度380km/h、最先端の安全技術と極上の乗車体験をお届けします。",
  keywords: ["新幹線", "高速鉄道", "蒼雷", "Shinkansen", "bullet train", "Japan rail"],
  openGraph: {
    title: "蒼雷新幹線 | Sōrai Shinkansen",
    description: "未来の高速鉄道体験 — 日本を繋ぐ、次世代の旅",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
