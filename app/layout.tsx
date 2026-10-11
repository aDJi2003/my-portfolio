import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";
import { personalInfo, education, journey } from "@/app/data/portfolio";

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
    default: `${personalInfo.name} | ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description:
    "AI Engineer specializing in Generative AI, Computer Vision, and Data Science. Building production AI systems at scale.",
  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Data Science",
    "Generative AI",
    "RAG",
    "Computer Vision",
    "UGM",
    "Indonesia",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.socials.linkedin }],
  creator: personalInfo.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description:
      "AI Engineer specializing in Generative AI, Computer Vision, and Data Science.",
    url: baseUrl,
    siteName: `${personalInfo.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description:
      "AI Engineer specializing in Generative AI, Computer Vision, and Data Science.",
  },
  robots: { index: true, follow: true },
};

/** Structured data so a search for the name can surface the real person. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  url: baseUrl,
  email: personalInfo.socials.email.replace("mailto:", ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: personalInfo.location,
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.school,
  },
  worksFor: {
    "@type": "Organization",
    name: journey[0].organization,
  },
  knowsAbout: [
    "Generative AI",
    "Retrieval-Augmented Generation",
    "Computer Vision",
    "Deep Learning",
    "MLOps",
  ],
  sameAs: [
    personalInfo.socials.github,
    personalInfo.socials.linkedin,
    personalInfo.socials.medium,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${bebasNeue.variable} ${outfit.variable}`}
    >
      <body className="bg-p5-black text-white antialiased font-outfit">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
