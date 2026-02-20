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
  Shield,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Understanding Health Insurance Plans | Educational Guide for India",
  description: "Learn how to understand and evaluate health insurance plans in India. Educational guide on plan types, coverage features, and factors to consider.",
  keywords: ["health insurance education", "understanding health plans", "mediclaim India", "health insurance guide"],
};

const planTypes = [
  {
    title: "Individual Health Insurance",
    description: "Covers a single person with a dedicated sum insured. Each family member has separate coverage.",
    features: [
      "Separate sum insured for each person",
      "Coverage not shared with others",
      "Premium based on individual age/health",
      "Can customize coverage per family member",
    ],
    idealFor: "Families with elderly members or those with specific health needs",
  },
  {
    title: "Family Floater Health Insurance",
    description: "Single policy covering entire family with shared sum insured. More flexible and usually economical.",
    features: [
      "One sum insured shared by all members",
      "Generally more cost-effective",
      "Flexible utilization of coverage",
      "Single premium for entire family",
    ],
    idealFor: "Young families with low to moderate health risks",
  },
  {
    title: "Senior Citizen Health Insurance",
    description: "Designed for people above 60 years with features suited to their needs.",
    features: [
      "Higher entry age (up to 80 years)",
      "Co-payment typically applicable",
      "Shorter waiting periods in some plans",
      "Annual health check-ups included",
    ],
    idealFor: "Individuals above 60 years seeking health coverage",
  },
  {
    title: "Critical Illness Insurance",
    description: "Pays lump sum on diagnosis of specified critical illnesses like cancer, heart attack, stroke.",
    features: [
      "Lump sum payout on diagnosis",
      "Fixed list of covered illnesses",
      "No hospitalization required for claim",
      "Can be standalone or rider",
    ],
    idealFor: "Those with family history of critical illnesses",
  },
  {
    title: "Personal Accident Insurance",
    description: "Covers accidental death, disability, and injuries. Complements health insurance.",
    features: [
      "Covers accidental death & disability",
      "Medical expenses from accidents",
      "Lower premium than health insurance",
      "Worldwide coverage often available",
    ],
    idealFor: "Everyone as supplement to health insurance",
  },
];

const keyFeatures = [
  {
    icon: IndianRupee,
    title: "Sum Insured",
    description: "Maximum amount payable for medical expenses. Choose based on healthcare costs in your city.",
    considerations: [
      "Metro cities need higher coverage",
      "Account for medical inflation (10-15% annually)",
      "Consider family size and age",
      "Can add super top-up for extra coverage",
    ],
  },
  {
    icon: Building,
    title: "Network Hospitals",
    description: "Hospitals where you can get cashless treatment without paying upfront.",
    considerations: [
      "Check for hospitals near your residence",
      "More network hospitals = better accessibility",
      "Verify your preferred hospitals are included",
      "Check network quality, not just numbers",
    ],
  },
  {
    icon: Clock,
    title: "Waiting Periods",
    description: "Time before certain coverage begins. Understand different types.",
    considerations: [
      "Initial: 30 days for most policies",
      "Pre-existing diseases: 1-4 years",
      "Specific diseases: 1-2 years",
      "Maternity: 9 months to 4 years",
    ],
  },
  {
    icon: Shield,
    title: "Room Rent & Sub-limits",
    description: "Restrictions on room type and various expenses. Can significantly impact claim.",
    considerations: [
      "No room rent limit is ideal",
      "Percentage limits (1% of SI) are common",
      "Sub-limits on specific treatments",
      "Co-payment increases out-of-pocket cost",
    ],
  },
];

const additionalFeatures = [
  { feature: "No Claim Bonus", description: "Bonus sum insured or premium discount for claim-free years" },
  { feature: "Restoration Benefit", description: "Reinstates sum insured if exhausted during the year" },
  { feature: "Day Care Procedures", description: "Coverage for treatments not requiring 24-hour hospitalization" },
  { feature: "Pre & Post Hospitalization", description: "Medical expenses before and after hospitalization" },
  { feature: "Domiciliary Treatment", description: "Treatment at home when hospital not possible" },
  { feature: "OPD Cover", description: "Outpatient expenses like doctor visits, diagnostic tests" },
  { feature: "Maternity Cover", description: "Expenses related to childbirth (has waiting period)" },
  { feature: "Health Check-up", description: "Free annual health screening for all insured members" },
];

const commonExclusions = [
  "Pre-existing diseases during waiting period",
  "Cosmetic/aesthetic treatments",
  "Dental treatment (unless accident-related)",
  "Vision/glasses (unless specifically covered)",
  "Self-inflicted injuries",
  "Drug/alcohol abuse related treatment",
  "Experimental treatments",
  "Obesity/surgery for weight loss",
  "Naturopathy/ayurvedic treatment (unless covered)",
  "Treatment outside India (unless global coverage)",
];

const faqs = [
  {
    question: "What is the difference between individual and family floater health insurance?",
    answer: "Individual health insurance provides separate sum insured for each family member. If one person uses their coverage, it doesn't affect others. Family floater provides a shared sum insured for all members - anyone can use up to the total coverage. Family floater is usually more economical for young families, while individual policies may be better for families with elderly members or those with chronic conditions.",
  },
  {
    question: "What is cashless claim and how does it work?",
    answer: "Cashless claim allows you to get treated at network hospitals without paying upfront. The insurer settles the bill directly with the hospital. You only pay for non-covered items or amounts exceeding sum insured. For cashless claims, you need to inform the insurer in advance (for planned treatment) or within 24-48 hours for emergencies. The hospital coordinates with the insurer for approval.",
  },
  {
    question: "Can I port my health insurance to another company?",
    answer: "Yes, IRDAI allows health insurance portability. You can switch insurers while retaining waiting period benefits earned in your existing policy. Apply for portability at least 45 days before your policy renewal date. The new insurer must accept your port-in request, and all continuity benefits (waiting periods completed) are transferred. Your no-claim bonus may also be transferred.",
  },
  {
    question: "What is co-payment in health insurance?",
    answer: "Co-payment is the percentage of claim amount you must pay from your pocket. For example, 20% co-payment means you pay ₹20,000 of a ₹1 lakh claim. Co-payment is common in senior citizen plans and policies for people with pre-existing conditions. Policies without co-payment have higher premiums but zero out-of-pocket expenses during claims.",
  },
  {
    question: "How much health insurance coverage do I need?",
    answer: "As a general rule, have at least 50% of your annual income or minimum ₹5-10 lakh per person. For families in metro cities, consider ₹10-20 lakh floater. Account for medical inflation, family history of illnesses, and lifestyle factors. Adding a super top-up plan can provide additional coverage (₹25-50 lakh) at low cost. Use our coverage estimator for a personalized recommendation.",
  },
  {
    question: "What is the difference between sum insured and sum assured?",
    answer: "Sum insured is used in general insurance (health, motor) and represents the maximum amount payable for claims - it's a reimbursement limit. Sum assured is used in life insurance and represents the guaranteed amount paid on the insured event. In health insurance, the sum insured is the maximum coverage available for medical expenses.",
  },
];

export default function UnderstandingHealthPlansPage() {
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
              Understanding Health Insurance Plans
            </h1>
            <p className="text-lg text-blue-100">
              A comprehensive educational guide to help you understand different types of health insurance, 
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
              <strong>Educational Content:</strong> This guide explains health insurance concepts for educational purposes. 
              We do not recommend or sell any specific insurance products. Consult a licensed insurance advisor for personalized advice.
            </div>
          </div>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Introduction */}
        <Card className="mb-8 border-l-4 border-l-[#dc2626]">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-3">What is Health Insurance?</h2>
            <p className="text-muted-foreground">
              Health insurance (also called mediclaim) provides financial protection against medical expenses due to illness, 
              injury, or accidents. It covers hospitalization costs, day care procedures, and in some policies, outpatient expenses. 
              With rising healthcare costs and medical inflation at 10-15% annually, health insurance is essential for protecting 
              your savings from unexpected medical emergencies. Understanding different plan types and features helps you choose 
              appropriate coverage for your family's needs.
            </p>
          </CardContent>
        </Card>

        {/* Plan Types */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Heart className="h-6 w-6 text-[#dc2626]" />
            Types of Health Insurance Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Key Features to Understand</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {keyFeatures.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#dc2626]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-[#dc2626]" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {item.considerations.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Additional Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Additional Features to Look For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalFeatures.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-4">
                  <h3 className="font-semibold text-sm mb-1">{item.feature}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {commonExclusions.map((exclusion, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{exclusion}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Note: Exclusions vary by policy. Always read the policy document for complete list of inclusions and exclusions.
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
                  {[
                    "Disclose all pre-existing conditions honestly",
                    "Check network hospitals in your area",
                    "Understand all waiting periods applicable",
                    "Read room rent and sub-limit clauses",
                    "Compare claim settlement ratios",
                    "Review policy annually and enhance coverage",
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
                    "Hide medical history or existing conditions",
                    "Choose based only on low premium",
                    "Ignore co-payment and sub-limit clauses",
                    "Forget to check claim settlement track record",
                    "Skip reading exclusions carefully",
                    "Delay claim intimation to insurer",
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
