import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Heart,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  Building,
  Users,
  Clock,
  IndianRupee,
  FileText,
  Shield,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How to Choose Health Insurance in India | Educational Guide",
  description: "Learn how to evaluate and choose health insurance in India. Understand key factors like coverage, network hospitals, waiting periods, and claim process without any sales pitch.",
  keywords: ["health insurance guide", "how to choose health insurance", "mediclaim India", "health insurance education"],
};

const keyFactors = [
  {
    icon: IndianRupee,
    title: "Sum Insured (Coverage Amount)",
    description: "The maximum amount the insurer will pay for medical expenses. Choose based on healthcare costs in your city and family size.",
    details: [
      "Consider rising medical inflation (10-15% annually)",
      "Higher coverage in metro cities due to higher costs",
      "Minimum ₹5-10 lakh for individual, ₹10-20 lakh for family",
      "Consider adding super top-up for higher coverage",
    ],
  },
  {
    icon: Building,
    title: "Network Hospitals",
    description: "Hospitals where you can avail cashless treatment. More network hospitals mean better accessibility.",
    details: [
      "Check if preferred hospitals are in network",
      "Look for wide network across India",
      "Verify network hospitals in your city",
      "Understand cashless claim process at network hospitals",
    ],
  },
  {
    icon: Clock,
    title: "Waiting Periods",
    description: "The time you must wait before certain coverage begins. Shorter waiting periods are better.",
    details: [
      "Initial waiting period: 30 days (standard)",
      "Pre-existing diseases: 1-4 years typically",
      "Specific diseases: 1-2 years for listed conditions",
      "Maternity: 9 months to 2 years",
    ],
  },
  {
    icon: Shield,
    title: "Claim Settlement Ratio",
    description: "Percentage of claims settled by the insurer. Higher ratio indicates reliability.",
    details: [
      "Look for claim ratio above 80%",
      "Check both cashless and reimbursement ratios",
      "Review complaint ratio as well",
      "Higher ratio means smoother claim experience",
    ],
  },
];

const additionalConsiderations = [
  {
    title: "Room Rent Limits",
    description: "Some policies cap the room rent. Understand if there's a limit (e.g., 1% of sum insured) or no limit.",
    learnMore: "/health-insurance/copayment-sublimits",
  },
  {
    title: "Co-payment Clause",
    description: "The portion of claim you pay from your pocket. Lower or no co-payment is better.",
    learnMore: "/health-insurance/copayment-sublimits",
  },
  {
    title: "No Claim Bonus",
    description: "Benefit for not making claims - can be bonus sum insured or premium discount.",
    learnMore: "/health-insurance",
  },
  {
    title: "Restoration Benefit",
    description: "Reinstates the sum insured if exhausted during the policy year. Understand restoration conditions.",
    learnMore: "/health-insurance",
  },
];

const doAndDonts = {
  dos: [
    "Disclose all pre-existing conditions honestly",
    "Read the policy wording carefully before purchasing",
    "Check if your preferred hospitals are in network",
    "Understand all waiting periods applicable",
    "Compare multiple policies on same parameters",
    "Check sub-limits and co-payment clauses",
  ],
  donts: [
    "Don't hide any medical history",
    "Don't choose solely based on low premium",
    "Don't ignore the room rent limit",
    "Don't forget to check network hospitals",
    "Don't skip reading exclusions",
    "Don't delay claims - inform insurer promptly",
  ],
};

const steps = [
  {
    step: 1,
    title: "Assess Your Healthcare Needs",
    description: "Consider family size, age of members, medical history, and lifestyle when estimating coverage needs.",
    link: "/health-insurance/how-much-cover",
  },
  {
    step: 2,
    title: "Choose Plan Type",
    description: "Decide between individual plans or family floater based on your requirements and budget.",
    link: "/health-insurance/individual-vs-family-floater",
  },
  {
    step: 3,
    title: "Check Network Hospitals",
    description: "Verify that good hospitals in your area are part of the insurer's network for cashless claims.",
    link: "/health-insurance/cashless-network",
  },
  {
    step: 4,
    title: "Understand Waiting Periods",
    description: "Know the waiting periods for different conditions, especially for pre-existing diseases.",
    link: "/health-insurance/waiting-period",
  },
  {
    step: 5,
    title: "Compare Key Features",
    description: "Compare coverage, sub-limits, co-payment, NCB, restoration benefits across options.",
    link: "/health-insurance",
  },
  {
    step: 6,
    title: "Read Policy Document",
    description: "Carefully read inclusions, exclusions, terms, and conditions before finalizing.",
    link: "/health-insurance/claim-process",
  },
];

const commonExclusions = [
  "Pre-existing diseases during waiting period",
  "Cosmetic/plastic surgery (unless medically necessary)",
  "Dental treatment (unless due to accident)",
  "Vision/Glasses (unless covered specifically)",
  "Self-inflicted injuries",
  "War, nuclear, and related perils",
  "Experimental treatments",
  "Treatment outside India (unless covered)",
];

export default function CompareHealthInsurancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <section className="hero-gradient text-white py-12">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">
              <BookOpen className="h-3 w-3 mr-1" />
              Educational Guide
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              How to Choose Health Insurance in India
            </h1>
            <p className="text-lg text-blue-100">
              A comprehensive educational guide on evaluating health insurance options. 
              Learn what factors matter without any sales pressure.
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
              <strong>Educational Content:</strong> This guide helps you understand how to evaluate health insurance options. 
              We do not recommend specific insurers or plans. Always verify information from official sources.
            </div>
          </div>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Introduction */}
        <Card className="mb-8 border-l-4 border-l-[#dc2626]">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-3">Understanding Health Insurance Selection</h2>
            <p className="text-muted-foreground">
              Health insurance is essential for protecting yourself and your family from unexpected medical expenses. 
              This guide explains the key factors to consider when evaluating health insurance policies, without promoting 
              any specific company or plan. The goal is to help you make an informed decision.
            </p>
          </CardContent>
        </Card>

        {/* Key Factors */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Star className="h-6 w-6 text-[#dc2626]" />
            Key Factors to Evaluate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {keyFactors.map((factor, index) => {
              const Icon = factor.icon;
              return (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#dc2626]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-[#dc2626]" />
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {steps.map((step, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#dc2626] text-white flex items-center justify-center flex-shrink-0 font-bold">
                      {step.step}
                    </div>
                    <div>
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

        {/* Common Exclusions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Common Exclusions to Know</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {commonExclusions.map((exclusion, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{exclusion}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Note: Exclusions vary by policy. Always read the policy document for complete list of exclusions.
              </p>
            </CardContent>
          </Card>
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
        <Card className="bg-gradient-to-r from-[#dc2626] to-[#059669] text-white">
          <CardContent className="pt-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">Educational Tools</h3>
              <p className="text-green-100">Use our calculators to estimate your health coverage needs</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-white text-[#dc2626] hover:bg-red-50">
                <Link href="/tools/health-coverage-estimator">
                  <Heart className="mr-2 h-4 w-4" />
                  Coverage Estimator
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/health-insurance/how-much-cover">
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
              href="https://www.gibl.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-[#1e40af] hover:underline"
            >
              IRDAI Grievance Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
