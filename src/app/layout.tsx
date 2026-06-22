import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SocialSyncProvider } from "@/context/SocialSyncContext";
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
  title: "SocialSync - Modern Social Media Automation Platform",
  description: "Create, schedule, publish and analyze your social media posts across Facebook, Instagram, LinkedIn, TikTok, X, Pinterest, and YouTube.",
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
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <SocialSyncProvider>
          {children}
        </SocialSyncProvider>
      </body>
    </html>
  );
}
