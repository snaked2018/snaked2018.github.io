import { Inter, Geist, Geist_Mono } from "next/font/google";
// import { sfProDisplay } from "./fonts";
import "./globals.css";
import siteData from "@/data/siteData.json";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, KEYWORDS, OG_IMAGE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
});

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

// Runs before paint so the saved (or OS) theme applies without a flash.
const themeScript = `try{var t=localStorage.getItem('rr-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#e7e7e3" },
  ],
};

// Structured data so search engines understand who this site is about.
const personLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: siteData.personal.name,
      url: SITE_URL,
      image: `${SITE_URL}${OG_IMAGE.url}`,
      jobTitle: "Full-Stack Developer",
      description: SITE_DESCRIPTION,
      address: { "@type": "PostalAddress", addressCountry: "PH" },
      knowsAbout: ["MERN stack", "MongoDB", "Express.js", "React", "Node.js", "TypeScript", "Remix", "Shopify", "Shopify Plus", "Liquid", "UX/UI design", "Technical SEO"],
      sameAs: [siteData.personal.socialLinks.linkedin, siteData.personal.socialLinks.github, siteData.personal.socialLinks.upwork],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body
        className={`${inter.variable} ${geist.variable} ${geistMono.variable} antialiased min-h-screen bg-rr-bg`}
      >
        {children}
      </body>
    </html>
  );
}
