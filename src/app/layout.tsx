import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://ai-tools-directory-vert.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "90+ AI Tools That Actually Matter — Skills, MCP & Repos (2026)",
    template: "%s | AI Tools Directory",
  },
  description:
    "Curated list of 90+ AI tools for developers. Claude Skills, MCP servers, and GitHub repos — filtered by category with live star counts. Zero fluff.",
  keywords: [
    "AI tools",
    "Claude Skills",
    "MCP servers",
    "Model Context Protocol",
    "AI coding tools",
    "Claude Code",
    "GitHub repos",
    "AI agents",
    "developer tools",
    "AI directory",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "90+ AI Tools That Actually Matter — Skills, MCP & Repos",
    description:
      "Curated directory of Claude Skills, MCP servers, and GitHub repos. Filtered, categorized, with live GitHub stats. Zero fluff.",
    url: siteUrl,
    siteName: "AI Tools Directory",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "90+ AI Tools That Actually Matter",
    description:
      "Claude Skills, MCP servers, and GitHub repos — filtered and categorized with live stats.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
