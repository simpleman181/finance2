import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Target,
  Shield,
  Heart,
  Users,
  Award,
  CheckCircle,
  AlertTriangle,
  Globe,
  TrendingUp,
  FileText,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Free Financial Education Platform for India",
  description: "Learn about FinanceTaxGuru's mission to provide free, unbiased financial education to every Indian. We help you understand insurance, taxation, and personal finance without any sales pressure.",
  keywords: ["about FinanceTaxGuru", "financial education India", "free finance courses", "insurance education", "tax literacy India"],
  openGraph: {
    title: "About FinanceTaxGuru - Free Financial Education for India",
    description: "Our mission is to provide free, unbiased financial education to every Indian.",
    type: "website",
  },
  alternates: {
    canonical: "https://financetaxguru.com/about",
  },
};

const values = [
  {
    icon: Shield,
    title: "Unbiased Information",
    description: "We don't sell any financial products. Our only goal is to educate. No commissions, no hidden agendas, no product recommendations.",
    color: "#1e40af",
  },
  {
    icon: Target,
    title: "Accuracy First",
    description: "We strive to provide accurate, up-to-date information. Our content is regularly reviewed and updated to reflect the latest regulations.",
    color: "#059669",
  },
  {
    icon: Heart,
    title: "Accessibility for All",
    description: "Financial education should be free and accessible to every Indian, regardless of income, location, or background. No paywalls, no subscriptions.",
    color: "#dc2626",
  },
  {
    icon: BookOpen,
    title: "Simplicity in Learning",
    description: "Complex financial concepts explained in simple language. We break down jargon and make finance understandable for everyone.",
    color: "#7c3aed",
  },
];

const whatWeOffer = [
  {
    title: "Insurance Education",
    description: "Comprehensive guides on term insurance, health insurance, claim processes, and understanding policy terms.",
    icon: Shield,
    topics: ["Term Insurance Basics", "Health Insurance Guide", "Claim Settlement", "Rider Explanations"],
  },
  {
    title: "Tax Education",
    description: "Understand income tax slabs, deductions, exemptions, and legal ways to save tax under Indian law.",
    icon: FileText,
    topics: ["Tax Slabs & Regimes", "Section 80C-80U", "Capital Gains Tax", "ITR Filing Guide"],
  },
  {
    title: "Personal Finance",
    description: "Build financial literacy with guides on budgeting, saving, investing, and retirement planning.",
    icon: TrendingUp,
    topics: ["Budgeting Basics", "Emergency Funds", "SIP & Mutual Funds", "Retirement Planning"],
  },
  {
    title: "Educational Tools",
    description: "Interactive calculators to help you understand coverage needs, tax calculations, and investment returns.",
    icon: Globe,
    topics: ["Coverage Estimators", "Tax Calculators", "SIP Calculator", "Financial Health Check"],
  },
];

const editorialStandards = [
  "All content is written with educational purpose only - no product promotion",
  "Information is verified against official sources (IRDAI, Income Tax Department, SEBI)",
  "Content is reviewed for accuracy and updated when regulations change",
  "We clearly distinguish between facts and general guidance",
  "All pages include relevant disclaimers about consulting professionals",
  "We cite official sources and provide links to government portals",
];

const aiDisclosure = [
  "Some content on this website may be created or assisted by AI tools to ensure consistency and coverage",
  "All AI-generated content is reviewed by our editorial team for accuracy",
  "AI helps us scale content creation while maintaining quality standards",
  "We are transparent about our use of technology in content creation",
  "AI does not replace the need for professional financial advice",
  "Final content quality and accuracy remains our responsibility",
];

const officialResources = [
  { name: "IRDAI (Insurance Regulatory and Development Authority)", url: "https://www.irdai.gov.in/", description: "Insurance regulator in India" },
  { name: "Income Tax Department", url: "https://www.incometax.gov.in/", description: "Official tax portal" },
  { name: "SEBI (Securities and Exchange Board of India)", url: "https://www.sebi.gov.in/", description: "Securities market regulator" },
  { name: "RBI (Reserve Bank of India)", url: "https://www.rbi.org.in/", description: "Banking and monetary authority" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-16">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">About Us</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Free Financial Education for{" "}
              <span className="text-yellow-300">Every Indian</span>
            </h1>
            <p className="text-lg text-blue-100 mb-6">
              FinanceTaxGuru is a free educational platform dedicated to improving financial literacy 
              in India. We believe everyone deserves access to unbiased financial knowledge without 
              any sales pressure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="cta-button text-white">
                <Link href="/term-insurance">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Start Learning
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="container px-4 md:px-6 py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <strong>Important:</strong> FinanceTaxGuru is an educational platform only. We are NOT a licensed 
              financial advisor, insurance broker, or tax consultant. We do NOT sell any financial products or 
              provide personalized advice. Always consult qualified professionals for your specific situation.
            </div>
          </div>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Our Mission */}
        <section className="mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Our Mission</h2>
            <Card className="border-l-4 border-l-[#1e40af]">
              <CardContent className="pt-6">
                <p className="text-lg text-muted-foreground mb-4">
                  Financial literacy in India remains alarmingly low. Millions of Indians buy insurance 
                  policies they don't understand, pay more tax than necessary, and make investment decisions 
                  based on tips rather than knowledge. We want to change that.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  FinanceTaxGuru was created with a simple mission: to provide every Indian with free, 
                  unbiased, and accurate financial education. We break down complex financial concepts 
                  into simple, actionable knowledge that anyone can understand.
                </p>
                <p className="text-lg text-muted-foreground">
                  We don't sell insurance. We don't recommend specific mutual funds. We don't have 
                  any products to push. Our only goal is to help you make informed financial decisions 
                  by understanding the fundamentals.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${value.color}15` }}
                      >
                        <Icon className="h-6 w-6" style={{ color: value.color }} />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{value.title}</CardTitle>
                        <CardDescription className="mt-2">{value.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        {/* What We Offer */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whatWeOffer.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="h-6 w-6 text-[#1e40af]" />
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </div>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {item.topics.map((topic, i) => (
                        <Badge key={i} variant="outline">{topic}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Editorial Standards */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Editorial Standards</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {editorialStandards.map((standard, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{standard}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* AI Content Disclosure */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">AI Content Disclosure</h2>
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#1e40af]">
                <AlertTriangle className="h-5 w-5" />
                Transparency About AI Use
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {aiDisclosure.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-[#1e40af] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Why Trust Us */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Why Trust Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-[#1e40af] mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Conflicts of Interest</h3>
                <p className="text-sm text-muted-foreground">
                  We don't earn commissions, have no partnerships with insurers, and 
                  don't benefit from any financial decisions you make.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <BookOpen className="h-12 w-12 text-[#059669] mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Educational Focus</h3>
                <p className="text-sm text-muted-foreground">
                  Every article, guide, and tool is designed purely for education. 
                  We explain concepts, not sell products.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-[#7c3aed] mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Community-Driven</h3>
                <p className="text-sm text-muted-foreground">
                  Our content addresses real questions from real people. We focus on 
                  what matters most to everyday Indians.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Official Resources */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Official Resources We Reference</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            We encourage you to verify all information from official government sources. 
            Here are the key regulatory bodies for financial matters in India:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {officialResources.map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="h-full card-hover">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-sm mb-1">{resource.name}</h3>
                        <p className="text-xs text-muted-foreground">{resource.description}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </section>

        {/* What We Are Not */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">What We Are NOT</h2>
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "We are NOT a licensed insurance broker or agent",
                  "We are NOT a SEBI-registered investment advisor",
                  "We are NOT a chartered accountant or tax consultant",
                  "We do NOT sell any financial products",
                  "We do NOT provide personalized financial advice",
                  "We do NOT recommend specific insurance plans or funds",
                  "We do NOT have partnerships with any financial companies",
                  "We do NOT receive commissions or referral fees",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-800">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Last Updated */}
        <div className="text-center text-sm text-muted-foreground mb-8">
          Last updated: January 2025
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-[#1e40af] to-[#059669] text-white">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Ready to Learn?</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Start your journey to financial literacy today. Our comprehensive guides 
                and educational tools are completely free.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-white text-[#1e40af] hover:bg-blue-50">
                  <Link href="/term-insurance">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Start Learning
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link href="/contact">
                    Contact Us
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
