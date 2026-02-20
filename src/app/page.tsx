import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Heart,
  Receipt,
  TrendingUp,
  Calculator,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Award,
  Clock,
  Target,
  ChevronRight,
  GraduationCap,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";

const categories = [
  {
    title: "Insurance Education",
    description: "Understand how term insurance and health insurance work in India. Learn about coverage, claims, and policy selection.",
    icon: Shield,
    color: "#1e40af",
    href: "/term-insurance",
    links: [
      { label: "Term Insurance Guide", href: "/term-insurance" },
      { label: "Health Insurance Guide", href: "/health-insurance" },
      { label: "Understanding Claim Ratios", href: "/term-insurance/claim-settlement-ratio" },
      { label: "Claim Process Explained", href: "/health-insurance/claim-process" },
    ],
  },
  {
    title: "Tax Education",
    description: "Learn about income tax in India - tax slabs, deductions, exemptions, and legal ways to save tax under the Income Tax Act.",
    icon: Receipt,
    color: "#059669",
    href: "/tax",
    links: [
      { label: "Complete Tax Guide", href: "/tax" },
      { label: "Section 80C Explained", href: "/tax/section-80c" },
      { label: "Old vs New Tax Regime", href: "/tax/old-vs-new-regime" },
      { label: "Capital Gains Tax", href: "/tax/capital-gains-shares" },
    ],
  },
  {
    title: "Personal Finance",
    description: "Build financial literacy - budgeting, saving, investing basics, retirement planning, and wealth creation fundamentals.",
    icon: TrendingUp,
    color: "#7c3aed",
    href: "/investing",
    links: [
      { label: "Finance Basics", href: "/investing" },
      { label: "What is SIP", href: "/investing/what-is-sip" },
      { label: "Emergency Fund Guide", href: "/investing/emergency-fund" },
      { label: "Retirement Planning", href: "/investing/retirement-planning" },
    ],
  },
  {
    title: "Educational Calculators",
    description: "Learn how financial calculations work. These educational tools help you understand coverage needs, tax calculations, and investment returns.",
    icon: Calculator,
    color: "#ea580c",
    href: "/tools/term-coverage-calculator",
    links: [
      { label: "Coverage Estimator", href: "/tools/term-coverage-calculator" },
      { label: "Tax Calculator", href: "/tax/income-tax-calculator" },
      { label: "SIP Return Calculator", href: "/tools/sip-return-calculator" },
      { label: "Financial Health Check", href: "/tools/financial-health-check" },
    ],
  },
];

const featuredTopics = [
  {
    title: "How Much Term Insurance Cover Do You Need?",
    description: "Learn the methods to calculate your ideal term insurance coverage based on income, liabilities, and family needs.",
    href: "/term-insurance/how-much-cover",
    icon: Shield,
    color: "#1e40af",
    category: "Insurance",
  },
  {
    title: "Understanding Income Tax Slabs",
    description: "Complete guide to income tax slabs in India for different age groups and income levels under both tax regimes.",
    href: "/tax/income-tax-slabs",
    icon: Receipt,
    color: "#059669",
    category: "Tax",
  },
  {
    title: "What is SIP and How Does it Work?",
    description: "A beginner-friendly explanation of Systematic Investment Plans and how they help in wealth creation over time.",
    href: "/investing/what-is-sip",
    icon: TrendingUp,
    color: "#7c3aed",
    category: "Investing",
  },
  {
    title: "Health Insurance Waiting Periods",
    description: "Understand different types of waiting periods in health insurance and how they affect your coverage.",
    href: "/health-insurance/waiting-period",
    icon: Heart,
    color: "#dc2626",
    category: "Insurance",
  },
];

const stats = [
  { label: "Educational Articles", value: "50+", icon: BookOpen },
  { label: "Learning Tools", value: "8+", icon: Calculator },
  { label: "Topics Covered", value: "25+", icon: Target },
  { label: "FAQs Answered", value: "100+", icon: GraduationCap },
];

const features = [
  "Comprehensive educational content for beginners to advanced learners",
  "Unbiased information without any product promotion",
  "Easy-to-understand language with practical examples",
  "Up-to-date information on Indian tax laws and regulations",
  "Free to access - no registration or payment required",
  "Coverage of common mistakes and how to avoid them",
];

const learningPaths = [
  {
    title: "Insurance Basics",
    description: "Start here if you're new to insurance concepts",
    topics: ["What is term insurance", "How health insurance works", "Understanding claim process"],
    icon: Shield,
    color: "#1e40af",
  },
  {
    title: "Tax Fundamentals",
    description: "Understand how income tax works in India",
    topics: ["Tax slabs and regimes", "Section 80C deductions", "Capital gains taxation"],
    icon: Receipt,
    color: "#059669",
  },
  {
    title: "Investment Basics",
    description: "Learn the fundamentals of investing",
    topics: ["What is SIP", "Emergency fund importance", "Retirement planning basics"],
    icon: TrendingUp,
    color: "#7c3aed",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white">
        <div className="container px-4 md:px-6 py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-white/20 text-white border-0">
                <GraduationCap className="h-3 w-3 mr-1" />
                Free Financial Education Platform
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Learn Finance,{" "}
                <span className="text-yellow-300">Insurance & Tax</span>{" "}
                in India
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-xl">
                A free educational resource to help Indians understand personal finance, 
                insurance concepts, and taxation. No products sold, no hidden agenda - 
                just unbiased knowledge.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="cta-button text-white">
                  <Link href="/term-insurance">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Start Learning
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/tools/financial-health-check">
                    Financial Health Check
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-blue-200 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                100% Free • No Registration • No Sales
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl transform rotate-3"></div>
                <div className="relative bg-white/10 backdrop-blur rounded-3xl p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#059669] flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Tax Education</p>
                      <p className="text-sm text-blue-100">Learn about deductions & exemptions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1e40af] flex items-center justify-center">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Insurance Concepts</p>
                      <p className="text-sm text-blue-100">Understand coverage, claims & policies</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#7c3aed] flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Investment Basics</p>
                      <p className="text-sm text-blue-100">Learn about SIPs, mutual funds & more</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#ea580c] flex items-center justify-center">
                      <Calculator className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Educational Tools</p>
                      <p className="text-sm text-blue-100">Learn how calculations work</p>
                    </div>
                  </div>
                </div>
              </div>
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
              <strong>Educational Purpose Only:</strong> This website provides general financial education and information. 
              We do not sell insurance, offer financial advice, or recommend specific products. 
              Always consult qualified professionals before making financial decisions.
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 border-b">
        <div className="container px-4 md:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1e40af]/10 mb-3">
                    <Icon className="h-6 w-6 text-[#1e40af]" />
                  </div>
                  <p className="text-3xl font-bold text-[#1e40af]">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container px-4 md:px-6 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Our{" "}
            <span className="gradient-text">Knowledge Base</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive educational content on insurance, taxation, and personal finance 
            to build your financial literacy from the ground up.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="card-hover group h-full">
                <CardHeader>
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <Icon className="h-7 w-7" style={{ color: category.color }} />
                  </div>
                  <CardTitle className="text-xl group-hover:text-[#1e40af] transition-colors">
                    <Link href={category.href}>{category.title}</Link>
                  </CardTitle>
                  <CardDescription className="text-base">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.links.map((link, linkIndex) => (
                      <Link
                        key={linkIndex}
                        href={link.href}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#1e40af] transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Topics Section */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 border-y">
        <div className="container px-4 md:px-6 py-16 md:py-20">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              <Lightbulb className="h-3 w-3 mr-1" />
              Popular Topics
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your{" "}
              <span className="gradient-text">Learning Journey</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These are some of our most-read educational articles to help you 
              understand important financial concepts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTopics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <Link key={index} href={topic.href}>
                  <Card className="card-hover h-full group">
                    <CardHeader>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                        style={{ backgroundColor: `${topic.color}15` }}
                      >
                        <Icon className="h-6 w-6" style={{ color: topic.color }} />
                      </div>
                      <Badge variant="outline" className="w-fit text-xs mb-2">
                        {topic.category}
                      </Badge>
                      <CardTitle className="text-lg group-hover:text-[#1e40af] transition-colors">
                        {topic.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{topic.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="container px-4 md:px-6 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Learning Paths</span> for Beginners
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            New to finance? Follow these structured learning paths to build your knowledge step by step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {learningPaths.map((path, index) => {
            const Icon = path.icon;
            return (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${path.color}15` }}
                  >
                    <Icon className="h-6 w-6" style={{ color: path.color }} />
                  </div>
                  <CardTitle>{path.title}</CardTitle>
                  <CardDescription>{path.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {path.topics.map((topic, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-[#059669]" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="bg-slate-50">
        <div className="container px-4 md:px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" variant="outline">
                Our Mission
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Free Financial Education for{" "}
                <span className="gradient-text">Every Indian</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                FinanceTaxGuru is a free educational platform dedicated to improving financial literacy in India. 
                We believe everyone deserves access to unbiased financial knowledge without any sales pressure.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <BookOpen className="h-8 w-8 text-[#1e40af] mx-auto mb-3" />
                <p className="text-2xl font-bold">Free</p>
                <p className="text-sm text-muted-foreground">Forever</p>
              </Card>
              <Card className="p-6 text-center">
                <Award className="h-8 w-8 text-[#7c3aed] mx-auto mb-3" />
                <p className="text-2xl font-bold">Quality</p>
                <p className="text-sm text-muted-foreground">Content</p>
              </Card>
              <Card className="p-6 text-center">
                <Target className="h-8 w-8 text-[#059669] mx-auto mb-3" />
                <p className="text-2xl font-bold">Unbiased</p>
                <p className="text-sm text-muted-foreground">Information</p>
              </Card>
              <Card className="p-6 text-center">
                <Clock className="h-8 w-8 text-[#ea580c] mx-auto mb-3" />
                <p className="text-2xl font-bold">Updated</p>
                <p className="text-sm text-muted-foreground">Regularly</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 md:px-6 pb-16 md:pb-20">
        <div className="hero-gradient rounded-2xl text-white text-center py-16 px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Improve Your Financial Knowledge?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Start your journey to financial literacy today. Our comprehensive guides 
            and educational tools are free for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="cta-button text-white">
              <Link href="/term-insurance">
                <BookOpen className="mr-2 h-4 w-4" />
                Start Learning Now
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/tools/financial-health-check">
                Check Financial Health
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
