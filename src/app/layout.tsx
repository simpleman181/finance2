import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FinanceTaxPro - Your Complete Guide to Finance, Insurance & Tax in India",
    template: "%s | FinanceTaxPro"
  },
  description: "Comprehensive guide to term insurance, health insurance, tax planning, and investments in India. Compare plans, use calculators, and make informed financial decisions.",
  keywords: ["term insurance", "health insurance", "income tax", "tax planning", "investments", "mutual funds", "SIP", "insurance comparison", "tax calculator", "India finance"],
  authors: [{ name: "FinanceTaxPro Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "FinanceTaxPro - Complete Finance, Insurance & Tax Guide",
    description: "Your one-stop destination for insurance, tax planning, and investment guidance in India",
    siteName: "FinanceTaxPro",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "FinanceTaxPro",
    description: "Complete guide to finance, insurance & tax in India",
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
