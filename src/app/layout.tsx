import type { Metadata, Viewport } from 'next';
import { Marcellus, Literata } from "next/font/google";
import "./globals.css";

import Providers from "./providers";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

// Display face: inscriptional Roman capitals for headings and the wordmark
const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

// Text face: designed for long-form reading on screens; optical sizes keep UI labels crisp
const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: 'Story Platform - Discover Amazing Stories',
  description: 'Explore our collection of captivating books. Read free chapters and unlock premium content from talented authors.',
};

export const viewport: Viewport = {
  themeColor: "#24103D",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${literata.variable}`}
    >
      <body className="min-h-screen flex flex-col text-text-primary">
        <Providers>
          <Header />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
