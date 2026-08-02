import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import "./globals.css";

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cursiveFont = Dancing_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy 19th Birthday, Ashley! 💕",
  description: "A private interactive journey celebrating Ashley's 19th birthday on August 3, 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} ${cursiveFont.variable} scroll-smooth h-full antialiased selection:bg-pink-300 selection:text-pink-900`}
    >
      <body className="min-h-full flex flex-col bg-pink-950 text-pink-50 font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
