import type { Metadata } from "next";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://priyachauhan.dev"),
  title: "Priya Chauhan — Software Development Engineer",
  description:
    "Priya Chauhan is a Software Development Engineer and Dual Degree CSE student at NIT Hamirpur, building scalable web applications and AI-powered products.",
  keywords: [
    "Priya Chauhan",
    "Software Development Engineer",
    "NIT Hamirpur",
    "Full Stack Developer",
    "React Developer",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Priya Chauhan" }],
  openGraph: {
    title: "Priya Chauhan — Software Development Engineer",
    description:
      "Building scalable web applications, AI-powered products, and solving complex problems.",
    type: "website",
    siteName: "Priya Chauhan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Priya Chauhan — Software Development Engineer",
    description:
      "Building scalable web applications, AI-powered products, and solving complex problems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} bg-bg text-white antialiased font-body`}
      >
        {children}
      </body>
    </html>
  );
}

