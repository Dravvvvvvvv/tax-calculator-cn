import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LicenseProviderWrapper } from "@/components/layout/LicenseProviderWrapper";
import { AppHeader } from "@/components/layout/AppHeader";
import { AppFooter } from "@/components/layout/AppFooter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "个税计算器 — 2024 中国个人所得税在线计算",
  description:
    "实时计算到手工资、五险一金和个税。支持专项附加扣除、年终奖优化。所有计算浏览器本地完成，零数据收集。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F5F7]">
        <LicenseProviderWrapper>
          <AppHeader />
          <div className="flex-1">{children}</div>
          <AppFooter />
        </LicenseProviderWrapper>
      </body>
    </html>
  );
}
