import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Umesh Yadav | Full Stack Developer Portfolio",
  description:
    "Portfolio of Umesh Yadav - Full Stack Developer with 3+ years experience in React.js, Next.js, TypeScript, Node.js, PostgreSQL, Docker & GenAI.",
  keywords: [
    "Umesh Yadav",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "TypeScript",
    "MERN Stack",
    "PERN Stack",
  ],
  authors: [{ name: "Umesh Yadav" }],
  openGraph: {
    title: "Umesh Yadav | Full Stack Developer Portfolio",
    description:
      "Full Stack Developer building scalable web applications and SaaS platforms with React, Next.js, Node.js, and PostgreSQL.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
