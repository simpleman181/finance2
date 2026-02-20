// Organization Schema for E-E-A-T
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "FinanceTaxGuru",
  "alternateName": "Finance Tax Guru",
  "url": "https://financetaxguru.com",
  "logo": "https://financetaxguru.com/logo.png",
  "description": "Free educational platform helping Indians understand finance, insurance, and taxation. No products sold - just unbiased knowledge.",
  "sameAs": [
    "https://twitter.com/financetaxguru",
    "https://www.linkedin.com/company/financetaxguru",
    "https://www.facebook.com/financetaxguru"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "contact@financetaxguru.com",
    "availableLanguage": ["English", "Hindi"]
  },
  "knowsAbout": [
    "Term Insurance",
    "Health Insurance",
    "Income Tax",
    "Tax Planning",
    "Personal Finance",
    "Investments",
    "Mutual Funds",
    "SIP"
  ]
}

// WebSite Schema for sitelinks search
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "FinanceTaxGuru",
  "url": "https://financetaxguru.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://financetaxguru.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}

// Article Schema
export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  author?: string;
  imageUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "url": article.url,
    "datePublished": article.datePublished,
    "dateModified": article.dateModified,
    "author": {
      "@type": "Organization",
      "name": article.author || "FinanceTaxGuru Editorial Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "FinanceTaxGuru",
      "logo": {
        "@type": "ImageObject",
        "url": "https://financetaxguru.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": article.url
    },
    ...(article.imageUrl && {
      "image": {
        "@type": "ImageObject",
        "url": article.imageUrl
      }
    })
  }
}

// FAQ Schema
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }
}

// Breadcrumb Schema
export function generateBreadcrumbSchema(breadcrumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `https://financetaxguru.com${item.url}`
    }))
  }
}

// HowTo Schema for guides
export function generateHowToSchema(data: {
  name: string;
  description: string;
  steps: { name: string; text: string; imageUrl?: string }[];
  totalTime?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": data.name,
    "description": data.description,
    "step": data.steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
      ...(step.imageUrl && { "image": step.imageUrl })
    })),
    ...(data.totalTime && { "totalTime": data.totalTime })
  }
}

// Educational Organization Schema
export const educationalOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "FinanceTaxGuru",
  "description": "Free financial education platform for Indian citizens",
  "url": "https://financetaxguru.com",
  "educationalLevel": "Beginner to Advanced",
  "educationalUse": "Self-paced learning",
  "learningResourceType": "Article, Guide, Calculator",
  "audience": {
    "@type": "Audience",
    "audienceType": "General Public",
    "geographicArea": {
      "@type": "AdministrativeArea",
      "name": "India"
    }
  }
}
