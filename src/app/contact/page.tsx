import { Metadata } from "next";
import { HeroSection } from "@/components/shared/hero-section";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Clock, 
  AlertTriangle, 
  Shield, 
  ExternalLink,
  MessageSquare,
  Users,
  BookOpen,
  HelpCircle
} from "lucide-react";
import ContactFormClient from "./contact-form-client";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch",
  description: "Contact FinanceTaxGuru for general inquiries about our educational content. We provide information about taxes, insurance, and investments in India. Note: We do not provide personalized financial advice.",
  keywords: ["contact financetaxguru", "financial education inquiry", "tax questions India", "insurance queries", "investment information"],
  openGraph: {
    title: "Contact FinanceTaxGuru",
    description: "Get in touch with FinanceTaxGuru for general inquiries about our educational content on taxes, insurance, and investments.",
    type: "website",
    url: "https://financetaxguru.com/contact",
  },
  alternates: {
    canonical: "https://financetaxguru.com/contact",
  },
};

// JSON-LD Schema for ContactPage
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact FinanceTaxGuru",
  "description": "Contact page for FinanceTaxGuru - Free financial education platform for India",
  "url": "https://financetaxguru.com/contact",
  "mainEntity": {
    "@type": "Organization",
    "name": "FinanceTaxGuru",
    "email": "contact@financetaxguru.com",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["English", "Hindi"],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      }
    }
  }
};

const faqs = [
  {
    question: "What types of questions can I ask FinanceTaxGuru?",
    answer: "You can ask questions about understanding financial concepts, clarification on tax rules, how insurance works, investment basics, and guidance on where to find official information. We help you understand the 'what' and 'how' of personal finance topics in India.",
  },
  {
    question: "What types of questions can FinanceTaxGuru NOT answer?",
    answer: "We cannot provide personalized financial advice, recommend specific insurance policies or investment products, suggest which mutual funds to buy, advise on how much coverage you need personally, or help with filing taxes for your specific situation. For these needs, please consult qualified professionals.",
  },
  {
    question: "Can you recommend the best term insurance or health insurance plan for me?",
    answer: "No, we do not recommend specific insurance plans or policies. Our content helps you understand how insurance works, what factors to consider, and questions to ask. For personalized recommendations, please consult an IRDAI-licensed insurance agent or use official comparison portals.",
  },
  {
    question: "Can you help me file my income tax return?",
    answer: "We provide educational content about income tax rules, deductions, and slabs, but we cannot file returns for you or provide advice on your specific tax situation. For filing taxes, please visit the official Income Tax Department portal or consult a chartered accountant.",
  },
  {
    question: "Do you provide investment advice or recommend mutual funds?",
    answer: "No, we do not provide investment advice or recommend specific mutual funds, stocks, or other investment products. Our content explains investment concepts and helps you understand how different options work. For investment advice, please consult a SEBI-registered investment advisor.",
  },
  {
    question: "How quickly will I receive a response?",
    answer: "We aim to respond to general inquiries within 2-3 business days. For urgent matters related to official government services (tax filing, insurance complaints, etc.), we recommend contacting the respective authorities directly using the links provided on this page.",
  },
];

const officialResources = [
  {
    title: "IRDAI (Insurance Regulatory and Development Authority)",
    description: "For insurance-related complaints, policy queries, and verifying insurance company licenses",
    url: "https://www.irdai.gov.in/",
    icon: Shield,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Income Tax Department",
    description: "For tax filing, PAN queries, refund status, and tax-related grievances",
    url: "https://www.incometax.gov.in/",
    icon: BookOpen,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "SEBI (Securities and Exchange Board of India)",
    description: "For investment-related complaints, mutual fund queries, and investor grievances",
    url: "https://www.sebi.gov.in/",
    icon: Users,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

const disclaimers = [
  {
    icon: AlertTriangle,
    title: "We do NOT provide personalized financial advice",
    description: "Our content is educational only. We cannot advise on your specific financial situation or needs.",
  },
  {
    icon: Shield,
    title: "We do NOT sell insurance or financial products",
    description: "FinanceTaxGuru is purely an educational platform. We have no products to sell and no commissions to earn.",
  },
  {
    icon: MessageSquare,
    title: "We do NOT recommend specific plans or policies",
    description: "We help you understand how to evaluate options, but we don't tell you which specific product to buy.",
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      {/* Hero Section */}
      <HeroSection
        badge="Get in Touch"
        title="Contact"
        titleHighlight="FinanceTaxGuru"
        description="Have questions about our educational content? We're here to help you understand taxes, insurance, and investments better. Please note: We provide educational information only, not personalized financial advice."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        variant="gradient"
      />

      <div className="container px-4 md:px-6 py-12">
        {/* Important Disclaimers */}
        <section className="max-w-4xl mx-auto mb-12">
          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-800">
                <AlertTriangle className="h-5 w-5" />
                Important Disclaimers
              </CardTitle>
              <CardDescription className="text-amber-700">
                Before contacting us, please understand what we can and cannot help with
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {disclaimers.map((item, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <item.icon className="h-5 w-5 text-amber-600" />
                      <h3 className="font-semibold text-sm">{item.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-white rounded-lg border border-amber-200">
                <p className="text-sm text-amber-800">
                  <strong>For Personalized Advice:</strong> Please consult a{" "}
                  <span className="font-semibold">SEBI-registered investment advisor</span> for investments, or an{" "}
                  <span className="font-semibold">IRDAI-licensed insurance agent</span> for insurance needs.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {/* Contact Form */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-[#1e40af]" />
                Send Us a Message
              </CardTitle>
              <CardDescription>
                Have a general question about our content? Fill out the form below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactFormClient />
            </CardContent>
          </Card>

          {/* Response Time & Info */}
          <div className="space-y-6">
            {/* Response Time */}
            <Card className="bg-gradient-to-br from-blue-50 to-green-50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full shadow-sm">
                    <Clock className="h-6 w-6 text-[#1e40af]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Response Time</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      We typically respond within <span className="font-semibold text-[#1e40af]">2-3 business days</span>. 
                      For urgent matters, please contact the official authorities directly.
                    </p>
                    <Badge className="bg-[#059669]/10 text-[#059669] hover:bg-[#059669]/20">
                      Educational inquiries only
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What We Help With */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-[#059669]" />
                  What We Can Help With
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <span className="text-sm">Clarification on tax rules and concepts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <span className="text-sm">Understanding insurance terminology</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <span className="text-sm">How investment options work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <span className="text-sm">Where to find official resources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <span className="text-sm">Content suggestions and feedback</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* What We Cannot Help With */}
            <Card className="border-red-100 bg-red-50/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-red-700">
                  <AlertTriangle className="h-5 w-5" />
                  What We Cannot Help With
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                      <span className="text-red-600 text-xs">✗</span>
                    </div>
                    <span className="text-sm">Personalized investment recommendations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                      <span className="text-red-600 text-xs">✗</span>
                    </div>
                    <span className="text-sm">Advice on which insurance policy to buy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                      <span className="text-red-600 text-xs">✗</span>
                    </div>
                    <span className="text-sm">Filing your tax returns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                      <span className="text-red-600 text-xs">✗</span>
                    </div>
                    <span className="text-sm">Specific mutual fund or stock tips</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Official Resources */}
        <section className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">
            Official Resources
          </h2>
          <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
            For official matters, complaints, or personalized services, please contact these government authorities directly
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {officialResources.map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer hover:border-[#1e40af]/30">
                  <CardContent className="pt-6">
                    <div className={`w-12 h-12 rounded-lg ${resource.bgColor} flex items-center justify-center mb-4`}>
                      <resource.icon className={`h-6 w-6 ${resource.color}`} />
                    </div>
                    <h3 className="font-semibold mb-2 flex items-center gap-1">
                      {resource.title}
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </h3>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <FAQAccordion 
            faqs={faqs} 
            title="Frequently Asked Questions" 
            description="Common questions about contacting FinanceTaxGuru"
          />
        </section>

        {/* Educational Purpose Notice */}
        <section className="max-w-4xl mx-auto mt-12">
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Educational Purpose Only:</strong> FinanceTaxGuru is a free educational platform designed to help Indians understand personal finance topics. We do not provide financial advice, sell products, or earn commissions. Always verify information with official sources and consult qualified professionals for personalized guidance.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
