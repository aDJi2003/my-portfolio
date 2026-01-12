import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// GANTI URL INI dengan domain asli kamu nanti (misal: https://adjidharmawan.com)
const baseUrl = process.env.NEXT_PUBLIC_VERCEL_URL 
  ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` 
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Adji Dharmawan Indrianto | Data Engineer & ML Enthusiast",
    template: "%s | Adji Dharmawan Indrianto"
  },
  description: "Portfolio of Adji Dharmawan Indrianto, an Information Engineering student at UGM specializing in Data Engineering, Machine Learning, and Full-Stack Development.",
  keywords: [
    "Adji Dharmawan Indrianto", 
    "Adji Dharmawan", 
    "Data Engineer UGM", 
    "Machine Learning Engineer Indonesia", 
    "Portfolio Data Science", 
    "Software Engineer Jogja"
  ],
  authors: [{ name: "Adji Dharmawan Indrianto" }],
  creator: "Adji Dharmawan Indrianto",
  openGraph: {
    title: "Adji Dharmawan Indrianto | Data & AI Portfolio",
    description: "Bridging the gap between Web Engineering and Data Science. Explore my projects in ML, DE, and Software Engineering.",
    url: baseUrl,
    siteName: "Adji Dharmawan Portfolio",
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
