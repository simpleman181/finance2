"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1 text-sm text-muted-foreground ${className}`}>
      <Link
        href="/"
        className="flex items-center gap-1 hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
        <span className="sr-only">Home</span>
      </Link>
      {items.map((item, index) => (
        <span key={item.href} className="flex items-center gap-1">
          <ChevronRight className="h-4 w-4" />
          {index === items.length - 1 ? (
            <span className="font-medium text-foreground" aria-current="page">
              {item.label}
            </span>
          ) : (
            <Link
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

// Breadcrumb schema generator for JSON-LD
export function generateBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const baseUrl = "https://financetaxguru.com";
  
  const itemListElement = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": baseUrl,
    },
    ...items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 2,
      "name": item.label,
      "item": `${baseUrl}${item.href}`,
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

// Predefined breadcrumb configurations
export const breadcrumbConfigs = {
  termInsurance: [
    { label: "Term Insurance", href: "/term-insurance" },
  ],
  termInsuranceSubpage: (slug: string, label: string) => [
    { label: "Term Insurance", href: "/term-insurance" },
    { label, href: `/term-insurance/${slug}` },
  ],
  healthInsurance: [
    { label: "Health Insurance", href: "/health-insurance" },
  ],
  healthInsuranceSubpage: (slug: string, label: string) => [
    { label: "Health Insurance", href: "/health-insurance" },
    { label, href: `/health-insurance/${slug}` },
  ],
  tax: [
    { label: "Tax Guide", href: "/tax" },
  ],
  taxSubpage: (slug: string, label: string) => [
    { label: "Tax Guide", href: "/tax" },
    { label, href: `/tax/${slug}` },
  ],
  investing: [
    { label: "Personal Finance", href: "/investing" },
  ],
  investingSubpage: (slug: string, label: string) => [
    { label: "Personal Finance", href: "/investing" },
    { label, href: `/investing/${slug}` },
  ],
  tools: [
    { label: "Educational Tools", href: "/tools/term-coverage-calculator" },
  ],
  toolsSubpage: (slug: string, label: string) => [
    { label: "Educational Tools", href: "/tools/term-coverage-calculator" },
    { label, href: `/tools/${slug}` },
  ],
};
