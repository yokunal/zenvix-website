import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zenvix | 24/7 AI Voice & Lead Automation Systems",
  description: "Zenvix deploys 24/7 voice agents, WhatsApp/SMS automation, and lead-capture systems for businesses that lose revenue from missed calls and slow follow-up.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-full flex flex-col font-sans bg-[#0A0A0F] text-[#F2F2F5]">
        {children}
      </body>
    </html>
  );
}
