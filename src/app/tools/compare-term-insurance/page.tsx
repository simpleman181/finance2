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
  Users,
  Clock,
  IndianRupee,
  FileText,
  Building,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How to Choose Term Insurance in India | Educational Guide",
  description: "Learn how to evaluate and choose term insurance in India. Understand key factors like claim settlement ratio, coverage amount, policy term, and riders without any sales pitch.",
  keywords: ["term insurance guide", "how to choose term insurance", "term insurance factors", "term insurance education India"],
};

const keyFactors = [
  {
    icon: FileCheck,
    title: "Claim Settlement Ratio (CSR)",
    description: "A crucial metric that shows what percentage of claims an insurer has settled. Look for insurers with CSR above 95% for reliability.",
    details: [
      "Published annually by IRDAI",
      "Higher ratio indicates better claim settlement track record",
      "Compare ratios over 3-5 years for consistency",
      "A ratio between 95-99% is considered excellent",
    ],
  },
  {
    icon: IndianRupee,
    title: "Premium Amount",
    description: "The amount you pay for your coverage. Premiums can vary significantly between insurers for similar coverage.",
    details: [
      "Compare premiums for identical coverage amounts",
      "Online plans typically have lower premiums",
      "Premium depends on age, health, and lifestyle",
      "Consider premium payment frequency options",
    ],
  },
  {
    icon: Clock,
    title: "Policy Term",
    description: "The duration for which the policy provides coverage. Choose a term that covers your earning years.",
    details: [
      "Ideally cover until retirement age (60-65 years)",
      "Longer terms have higher premiums",
      "Some plans offer whole life coverage",
      "Consider your financial responsibilities timeline",
    ],
  },
  {
    icon: Shield,
    title: "Sum Assured (Coverage Amount)",
    description: "The amount paid to nominees in case of death. Should be sufficient to replace your income and cover liabilities.",
    details: [
      "Generally 10-20 times your annual income",
      "Account for loans, debts, and future expenses",
      "Consider inflation and family's lifestyle needs",
      "Use human life value method for accurate calculation",
    ],
  },
];

const additionalConsiderations = [
  {
    title: "Rider Options",
    description: "Additional benefits that enhance your base policy. Common riders include critical illness, accidental death, and waiver of premium.",
    learnMore: "/term-insurance/riders",
  },
  {
    title: "Payout Options",
    description: "How the death benefit is paid - lump sum, monthly income, or a combination. Choose based on family's financial literacy and needs.",
    learnMore: "/term-insurance",
  },
  {
    title: "Company Reputation",
    description: "Consider the insurer's market presence, customer service quality, and complaint resolution track record.",
    learnMore: "/term-insurance/claim-settlement-ratio",
  },
  {
    title: "Medical Requirements",
    description: "Some policies require medical tests while others don't. Understand how this affects coverage and premiums.",
    learnMore: "/term-insurance",
  },
];

const doAndDonts = {
  dos: [
    "Compare multiple insurers before deciding",
    "Read the policy document thoroughly",
    "Disclose all health and lifestyle information honestly",
    "Choose coverage based on your family's needs, not just premium",
    "Review your coverage periodically",
    "Inform nominees about the policy details",
  ],
  donts: [
    "Don't hide any medical history or lifestyle habits",
    "Don't choose based only on lowest premium",
    "Don't ignore the claim settlement ratio",
    "Don't skip understanding policy exclusions",
    "Don't delay buying - premiums increase with age",
    "Don't buy without understanding the terms and conditions",
  ],
};

const steps = [
  {
    step: 1,
    title: "Calculate Your Coverage Need",
    description: "Use the human life value method or income replacement method to determine how much coverage your family needs.",
    link: "/term-insurance/how-much-cover",
  },
  {
    step: 2,
    title: "Check Your Eligibility",
    description: "Review age requirements, health criteria, and occupation restrictions that may affect your application.",
    link: "/term-insurance",
  },
  {
    step: 3,
    title: "Compare Key Parameters",
    description: "Evaluate insurers based on claim settlement ratio, solvency ratio, and customer service quality.",
    link: "/term-insurance/claim-settlement-ratio",
  },
  {
    step: 4,
    title: "Understand the Features",
    description: "Learn about different plan types, riders, and payout options available in the market.",
    link: "/term-insurance/riders",
  },
  {
    step: 5,
    title: "Read Policy Documents",
    description: "Carefully read the fine print including exclusions, waiting periods, and terms before making a decision.",
    link: "/term-insurance/mistakes",
  },
];

export default function CompareTermInsurancePage() {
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
              How to Choose Term Insurance in India
            </h1>
            <p className="text-lg text-blue-100">
              A comprehensive educational guide on factors to consider when evaluating term insurance options. 
              Learn what to look for without any sales pressure.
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
              <strong>Educational Content:</strong> This guide helps you understand how to evaluate term insurance options. 
              We do not recommend specific insurers or plans. Always verify information from official sources and consult a licensed advisor.
            </div>
          </div>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Introduction */}
        <Card className="mb-8 border-l-4 border-l-[#1e40af]">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-3">Understanding Term Insurance Selection</h2>
            <p className="text-muted-foreground">
              Choosing the right term insurance involves understanding your coverage needs and evaluating insurers on key parameters. 
              This guide explains the factors you should consider, without promoting any specific company or plan. 
              The goal is to help you make an informed decision based on your unique circumstances.
            </p>
          </CardContent>
        </Card>

        {/* Key Factors */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Star className="h-6 w-6 text-[#1e40af]" />
            Key Factors to Evaluate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {keyFactors.map((factor, index) => {
              const Icon = factor.icon;
              return (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#1e40af]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-[#1e40af]" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{factor.title}</CardTitle>
                        <CardDescription className="mt-1">{factor.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {factor.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Step by Step Guide */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FileText className="h-6 w-6 text-[#059669]" />
            Step-by-Step Evaluation Process
          </h2>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#1e40af] text-white flex items-center justify-center flex-shrink-0 font-bold">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{step.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                      <Link href={step.link} className="text-sm text-[#1e40af] hover:underline flex items-center gap-1">
                        Learn more <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Considerations */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Building className="h-6 w-6 text-[#7c3aed]" />
            Additional Considerations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {additionalConsiderations.map((item, index) => (
              <Card key={index} className="card-hover">
                <CardHeader>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={item.learnMore} className="text-sm text-[#1e40af] hover:underline flex items-center gap-1">
                    Learn more <ArrowRight className="h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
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
                  {doAndDonts.dos.map((item, index) => (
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
                  {doAndDonts.donts.map((item, index) => (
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

        {/* Related Tools */}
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
            Verify insurer information from official sources:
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
