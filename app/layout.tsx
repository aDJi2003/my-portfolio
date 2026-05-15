import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const baseUrl = "https://adjidi.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Adji Dharmawan Indrianto | AI Engineer",
    template: "%s | Adji Dharmawan Indrianto",
  },
  description:
    "AI Engineer specializing in Generative AI, Computer Vision, and Data Science. Building production AI systems at scale.",
  keywords: ["AI Engineer", "Data Science", "Machine Learning", "RAG", "Computer Vision", "UGM", "Indonesia"],
  authors: [{ name: "Adji Dharmawan Indrianto" }],
  creator: "Adji Dharmawan Indrianto",
  openGraph: {
    title: "Adji Dharmawan Indrianto | AI Engineer",
    description: "AI Engineer specializing in Generative AI, Computer Vision, and Data Science.",
    url: baseUrl,
    siteName: "Adji Dharmawan Portfolio",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${bebasNeue.variable} ${outfit.variable}`}>
      <body className="bg-p5-black text-white antialiased font-outfit">{children}</body>
    </html>
  );
}
