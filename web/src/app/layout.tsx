import type { Metadata } from "next";
import { Inter, Noto_Serif_SC } from "next/font/google";
import { getFaviconDataUrl } from "@/lib/favicon-data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif_SC({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yuri — AI 原生组织中枢系统",
  description:
    "该知道的，不用开会就能知道。该想清楚的，AI 陪你一起推演。专注企业运行过程的知识加工——采集、解析、注入、编排。",
  openGraph: {
    title: "Yuri — AI 原生组织中枢系统",
    description:
      "AI 原生组织中枢系统。专注企业运行过程的知识加工——采集、解析、注入、编排。",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faviconDataUrl = getFaviconDataUrl();

  return (
    <html lang="zh-CN" className={`${inter.variable} ${notoSerif.variable} h-full`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js-enabled');",
          }}
        />
        <link rel="icon" type="image/png" href={faviconDataUrl} />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
