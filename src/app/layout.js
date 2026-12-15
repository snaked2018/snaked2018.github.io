import { Inter, Geist, Geist_Mono } from "next/font/google";
// import { sfProDisplay } from "./fonts";
import "./globals.css";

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
  title: "Ron Reciproco — Shopify & Full-stack Developer",
  description: "Certified Shopify developer building fast, custom storefronts and web apps for brands that want to sell more.",
  keywords: ["portfolio", "web development", "digital design", "Ron Reciproco", "Remix Digital"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.variable} ${geist.variable} ${geistMono.variable} antialiased min-h-screen bg-rr-bg`}
      >
        {children}
      </body>
    </html>
  );
}
