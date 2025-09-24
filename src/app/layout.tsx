import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio - Maximize your options",
  description: "副業案件獲得を目指すポートフォリオサイト",
  keywords: ["Web開発", "フリーランス", "副業", "Next.js", "TypeScript"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Portfolio - Maximize your options",
    description: "副業案件獲得を目指すポートフォリオサイト",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio - Maximize your options",
    description: "副業案件獲得を目指すポートフォリオサイト",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
