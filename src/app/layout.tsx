import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { organizationSchema, websiteSchema, educationalOrganizationSchema } from "@/lib/schema";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const baseUrl = "https://financetaxguru.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "FinanceTaxGuru - Free Financial Education Platform for India",
    template: "%s | FinanceTaxGuru"
  },
  description: "Free educational platform for financial literacy in India. Learn about term insurance, health insurance, income tax, investments, and personal finance. No products sold - just unbiased knowledge.",
  keywords: ["financial education", "term insurance guide", "health insurance education", "income tax basics", "tax slabs India", "SIP investment basics", "personal finance India", "financial literacy", "insurance awareness"],
  authors: [{ name: "FinanceTaxGuru Editorial Team" }],
  creator: "FinanceTaxGuru",
  publisher: "FinanceTaxGuru",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "FinanceTaxGuru - Free Financial Education for India",
    description: "Free educational platform helping Indians understand finance, insurance, and taxation. Learn without any sales pressure.",
    siteName: "FinanceTaxGuru",
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "FinanceTaxGuru - Free Financial Education Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FinanceTaxGuru - Free Financial Education for India",
    description: "Free educational platform helping Indians understand finance, insurance, and taxation.",
    images: [`${baseUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: baseUrl,
  },
};

// JSON-LD Structured Data
const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    websiteSchema,
    educationalOrganizationSchema,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
