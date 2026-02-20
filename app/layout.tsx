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

export const metadata: Metadata = {
  title: "রমজান সময়সূচী ২০২৬ | Ramadan Schedule 2026 - Bangladesh",
  description:
    "বাংলাদেশের ৮ বিভাগের সেহরি ও ইফতারের সময়সূচী, কাউন্টডাউন টাইমার, দোয়া এবং নামাজ ট্র্যাকার। Ramadan 2026 Sehri & Iftar timetable for all 8 divisions of Bangladesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
