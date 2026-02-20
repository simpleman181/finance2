import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  FileCheck,
  TrendingUp,
  IndianRupee,
  FileText,
  Award,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Understanding Term Insurance Plans | Educational Guide for India",
  description: "Learn how to understand and evaluate term insurance plans in India. Educational guide on coverage types, features, and factors to consider when selecting term insurance.",
  keywords: ["term insurance education", "understanding term plans", "term insurance features India", "term insurance guide"],
};

const planTypes = [
  {
    title: "Level Term Insurance",
    description: "The most basic and affordable type where the sum assured remains constant throughout the policy term. Premium remains level too.",
    features: [
      "Fixed death benefit throughout policy term",
      "Most affordable premium option",
      "Simple to understand and compare",
      "Available from all major insurers",
    ],
    idealFor: "Young families with stable income needs",
  },
  {
    title: "Increasing Term Insurance",
    description: "Sum assured increases by a fixed percentage (usually 5-10%) annually to combat inflation and rising lifestyle needs.",
    features: [
      "Coverage increases every year automatically",
      "Helps fight inflation impact",
      "Higher premium than level term",
      "Good for long-term protection",
    ],
    idealFor: "Young individuals planning long-term coverage",
  },
  {
    title: "Decreasing Term Insurance",
    description: "Coverage decreases over time, typically aligned with decreasing liabilities like home loans. Premium remains constant.",
    features: [
      "Coverage decreases over policy term",
      "Often used for loan protection",
      "Lower premium than level term",
      "Matches reducing financial obligations",
    ],
    idealFor: "Those with decreasing liabilities (home loans)",
  },
  {
    title: "Return of Premium (ROP)",
    description: "Returns all premiums paid if you survive the policy term. Significantly higher premium than regular term insurance.",
    features: [
      "Premium returned if you survive term",
      "Much higher premium (40-50% more)",
      "Considered a savings element",
      "Survival benefit guaranteed",
    ],
    idealFor: "Those wanting survival benefits",
  },
];

const commonFeatures = [
  {
    title: "Death Benefit Payout Options",
    description: "Understand the different ways the sum assured can be paid to your nominees:",
    options: [
      { type: "Lump Sum", desc: "Entire amount paid at once - most common option" },
      { type: "Monthly Income", desc: "Fixed monthly payments for a specified period" },
      { type: "Combination", desc: "Part lump sum + part monthly income" },
      { type: "Increasing Income", desc: "Monthly income that increases over time" },
    ],
  },
  {
    title: "Policy Term Options",
    description: "The duration for which coverage is provided:",
    options: [
      { type: "Regular Pay", desc: "Pay premiums for entire policy duration" },
      { type: "Limited Pay", desc: "Pay premiums for shorter period (e.g., 10 years)" },
      { type: "Single Pay", desc: "One-time premium payment" },
    ],
  },
];

const whatToCheck = [
  {
    icon: FileCheck,
    title: "Claim Settlement Ratio",
    description: "Check the insurer's track record of settling claims. Published annually by IRDAI, look for ratios above 95% for reliability.",
    tip: "Compare 3-5 year trends, not just one year",
  },
  {
    icon: IndianRupee,
    title: "Premium Structure",
    description: "Understand what affects your premium - age, health, lifestyle, occupation. Premiums vary significantly between insurers.",
    tip: "Compare quotes for identical coverage amounts",
  },
  {
    icon: FileText,
    title: "Policy Exclusions",
    description: "Know what's NOT covered. Common exclusions include suicide (first year), dangerous activities, pre-existing conditions.",
    tip: "Read the fine print carefully",
  },
  {
    icon: Shield,
    title: "Rider Availability",
    description: "Additional covers like critical illness, accidental death, waiver of premium can enhance protection.",
    tip: "Critical illness rider is highly valuable",
  },
  {
    icon: Clock,
    title: "Entry/Exit Age",
    description: "Check minimum and maximum entry age, maturity age. Most policies mature at 70-80 years.",
    tip: "Buy early for lower premiums",
  },
  {
    icon: Award,
    title: "Solvency Ratio",
    description: "Indicates insurer's financial health. A ratio above 1.5 (IRDAI mandate) suggests ability to honor claims.",
    tip: "Higher ratio means better financial stability",
  },
];

const faqs = [
  {
    question: "What is the difference between term insurance and life insurance?",
    answer: "Term insurance is a type of life insurance that provides pure risk coverage for a specific period. Unlike traditional life insurance (endowment or money-back plans), term insurance has no investment component or maturity benefit. It offers the highest coverage at the lowest premium but pays only if death occurs during the policy term.",
  },
  {
    question: "How much term insurance coverage should I have?",
    answer: "A common rule of thumb is 10-20 times your annual income. However, a more accurate approach is the Human Life Value (HLV) method which considers your future earnings, existing liabilities (loans), future expenses (children's education, marriage), and family's regular expenses. Use our coverage calculator for a personalized estimate.",
  },
  {
    question: "What happens if I miss a premium payment?",
    answer: "Most policies offer a grace period of 15-30 days for monthly premiums and 30 days for annual premiums. If you miss the grace period, the policy lapses. However, you can revive a lapsed policy within 2-5 years (varies by insurer) by paying pending premiums with interest and possibly undergoing medical tests.",
  },
  {
    question: "Can I have multiple term insurance policies?",
    answer: "Yes, you can have multiple term insurance policies from different insurers. However, you must disclose existing policies when applying for a new one. Having multiple policies can be useful for staggering coverage as liabilities reduce over time. Claims from all policies can be made together.",
  },
  {
    question: "Is medical test mandatory for term insurance?",
    answer: "Medical tests are usually required for coverage above ₹50 lakhs or for applicants above a certain age (usually 40-45 years). Some insurers offer policies without medical tests up to certain coverage limits, but these may have higher premiums or limited coverage. Medical tests are typically conducted at insurer's cost.",
  },
  {
    question: "What is the difference between online and offline term insurance?",
    answer: "Online term insurance is purchased directly from insurer's website, usually 20-30% cheaper due to no agent commission. Offline is purchased through agents who provide guidance but cost more. Policy terms and claim process are identical. Online policies often have instant issuance for young, healthy applicants.",
  },
];

export default function UnderstandingTermPlansPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <section className="hero-gradient text-white py-12">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">
              <BookOpen className="h-3 w-3 mr-1" />
              Educational Guide
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Understanding Term Insurance Plans
            </h1>
            <p className="text-lg text-blue-100">
              A comprehensive educational guide to help you understand different types of term insurance, 
              their features, and factors to consider when evaluating options.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="container px-4 md:px-6 py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <strong>Educational Content:</strong> This guide explains term insurance concepts for educational purposes. 
              We do not recommend or sell any specific insurance products. Consult a licensed insurance advisor for personalized advice.
            </div>
          </div>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Introduction */}
        <Card className="mb-8 border-l-4 border-l-[#1e40af]">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-3">What is Term Insurance?</h2>
            <p className="text-muted-foreground">
              Term insurance is the simplest and most affordable form of life insurance. It provides financial protection 
              to your family by paying a death benefit if you pass away during the policy term. Unlike traditional life 
              insurance plans, term insurance has no investment component - it offers pure risk coverage at the lowest cost. 
              Understanding the different types and features helps you make an informed decision based on your specific needs.
            </p>
          </CardContent>
        </Card>

        {/* Plan Types */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-[#1e40af]" />
            Types of Term Insurance Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {planTypes.map((plan, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{plan.title}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-slate-50 p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Ideal for:</strong> {plan.idealFor}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Common Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Key Features to Understand</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commonFeatures.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {feature.options.map((option, i) => (
                      <div key={i} className="flex gap-3 p-2 bg-slate-50 rounded">
                        <Badge variant="outline" className="flex-shrink-0">{option.type}</Badge>
                        <span className="text-sm">{option.desc}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* What to Check */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">What to Check When Evaluating Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whatToCheck.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#1e40af]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-[#1e40af]" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                        <p className="text-xs text-[#1e40af] bg-blue-50 p-2 rounded">
                          💡 {item.tip}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Do's and Don'ts */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Do's and Don'ts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-[#059669] flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Do's
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "Compare claim settlement ratios over multiple years",
                    "Disclose all health information honestly",
                    "Choose coverage based on family's actual needs",
                    "Read policy exclusions carefully",
                    "Inform nominees about policy details",
                    "Review coverage as your life changes",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-[#dc2626] flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Don'ts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "Hide medical history or lifestyle habits",
                    "Choose based only on lowest premium",
                    "Ignore the claim settlement track record",
                    "Skip understanding policy exclusions",
                    "Delay buying - premiums increase with age",
                    "Buy without understanding terms and conditions",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-[#dc2626] flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-base">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Educational Tools */}
        <Card className="bg-gradient-to-r from-[#1e40af] to-[#059669] text-white">
          <CardContent className="pt-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">Educational Tools</h3>
              <p className="text-blue-100">Use our calculators to understand your coverage needs</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-white text-[#1e40af] hover:bg-blue-50">
                <Link href="/tools/term-coverage-calculator">
                  <Shield className="mr-2 h-4 w-4" />
                  Coverage Estimator
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/term-insurance/how-much-cover">
                  Learn About Coverage
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Official Resources */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Verify information from official sources:
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href="https://www.irdai.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-[#1e40af] hover:underline"
            >
              IRDAI Website
            </a>
            <a 
              href="https://www.labservices.irdai.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-[#1e40af] hover:underline"
            >
              IRDAI Integrated Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
