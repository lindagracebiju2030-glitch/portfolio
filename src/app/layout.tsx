import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Linda Grace Biju | B.Tech CSE Student & Aspiring Software Developer",
  description:
    "Personal portfolio of Linda Grace Biju, a B.Tech Computer Science and Engineering student at Amal Jyothi College of Engineering, Kerala, India. Exploring technology, software development, and innovation.",
  keywords: [
    "Linda Grace Biju",
    "Computer Science",
    "Amal Jyothi College of Engineering",
    "Software Developer",
    "B.Tech CSE",
    "Portfolio",
    "Kerala",
  ],
  authors: [{ name: "Linda Grace Biju" }],
  openGraph: {
    title: "Linda Grace Biju | Portfolio",
    description:
      "B.Tech Computer Science Student | Aspiring Software Developer | Tech Enthusiast",
    type: "website",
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
      className={`${plusJakarta.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#060919] text-slate-100 font-sans selection:bg-violet-400/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
