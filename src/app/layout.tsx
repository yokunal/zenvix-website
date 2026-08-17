import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Background3D } from "@/components/Background3D";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zenvix | Systems That Outperform — AI Voice & Lead Automation",
  description: "Zenvix deploys 24/7 autonomous AI voice agents, WhatsApp intake pipelines, and lead-capture systems for businesses that lose revenue from missed calls and slow follow-up.",
  icons: {
    icon: "/favicon.ico",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-full flex flex-col font-sans bg-[#06080F] text-[#F8FAFC] selection:bg-[#00F0FF] selection:text-[#06080F] relative">
        {/* Interactive 3D Neural Particle & Wireframe Canvas Background */}
        <Background3D />

        {/* Subtle Luxury Film Grain Texture Overlay */}
        <div 
          aria-hidden="true" 
          className="fixed inset-0 pointer-events-none z-50 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"
        />

        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
