import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  AlertTriangle,
  BookOpen,
  Ban,
  RefreshCw,
  ExternalLink,
  UserCheck,
  Scale,
  Shield,
  Bot,
  User,
  FileText,
  Gavel,
  Info,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer - Legal Information and Terms of Use",
  description: "Important legal disclaimers for FinanceTaxGuru. Understand our educational purpose, limitations of liability, and user responsibilities. Read before using our financial education platform.",
  keywords: ["disclaimer", "legal terms", "financial education disclaimer", "IRDAI", "SEBI", "no financial advice", "educational purpose"],
  openGraph: {
    title: "Disclaimer - FinanceTaxGuru Legal Information",
    description: "Important legal disclaimers for FinanceTaxGuru educational platform. Understand terms of use and limitations.",
    type: "article",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = "January 15, 2025";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="container px-4 md:px-6 py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">
              <FileText className="h-3 w-3 mr-1" />
              Legal Information
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Disclaimer & Terms of Use
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl">
              Please read this disclaimer carefully before using FinanceTaxGuru. 
              By accessing this website, you agree to the terms outlined below.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-slate-400">
              <Clock className="h-4 w-4" />
              <span>Last Updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice Banner */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="container px-4 md:px-6 py-4">
          <Alert className="bg-transparent border-0 p-0">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <AlertTitle className="text-amber-800 font-semibold">Important Notice</AlertTitle>
            <AlertDescription className="text-amber-700">
              FinanceTaxGuru is an educational platform only. We do not sell financial products, 
              provide personalized advice, or recommend specific investments. Always consult qualified 
              professionals before making financial decisions.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Main Content */}
      <main className="container px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* 1. General Disclaimer */}
          <Card id="general-disclaimer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-blue-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">1. General Disclaimer</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                FinanceTaxGuru (the &quot;Website&quot;) is an independent educational platform designed to 
                provide general information about personal finance, insurance, taxation, and investment 
                concepts for residents of India. The content published on this Website is intended 
                <strong> solely for educational and informational purposes</strong> and should not be 
                construed as professional financial advice, legal advice, tax advice, or any other 
                form of professional consultation.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                The information provided on this Website is general in nature and does not take into 
                account your personal financial situation, objectives, or needs. Each individual&apos;s 
                financial circumstances are unique, and what may be appropriate for one person may not 
                be suitable for another. Therefore, you should not rely solely on the information 
                contained herein when making financial decisions.
              </p>
              <Alert className="mt-4 bg-slate-50 border-slate-200">
                <Info className="h-4 w-4 text-slate-600" />
                <AlertDescription className="text-slate-700">
                  This Website is not affiliated with, endorsed by, or connected to any government 
                  agency, financial institution, insurance company, or regulatory body in India or elsewhere.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* 2. Not Financial Advice */}
          <Card id="not-financial-advice">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Ban className="h-5 w-5 text-red-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">2. Not Financial Advice</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-red-800 font-semibold text-lg">
                  ⚠️ IMPORTANT: This is NOT personalized financial advice.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                The content, articles, calculators, tools, and information provided on FinanceTaxGuru 
                do not constitute personalized financial advice, investment recommendations, tax 
                planning advice, or insurance recommendations. We do not provide:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                <li>Personalized investment recommendations based on your risk profile</li>
                <li>Tax planning strategies tailored to your specific financial situation</li>
                <li>Insurance needs analysis or policy recommendations</li>
                <li>Portfolio management or asset allocation advice</li>
                <li>Retirement planning specific to your circumstances</li>
                <li>Estate planning or wealth transfer recommendations</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Any examples, scenarios, or case studies presented on this Website are hypothetical 
                and for illustrative purposes only. They are not intended to represent actual 
                investment outcomes or to serve as recommendations for any particular course of action.
              </p>
            </CardContent>
          </Card>

          {/* 3. No Product Sales */}
          <Card id="no-product-sales">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-green-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">3. No Product Sales or Recommendations</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                FinanceTaxGuru operates as a purely educational platform. We hereby clarify that:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-semibold mb-2">We DO NOT:</p>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• Sell any insurance products</li>
                    <li>• Distribute mutual funds or other financial products</li>
                    <li>• Act as an insurance agent or broker</li>
                    <li>• Receive commissions from any financial product</li>
                    <li>• Have tie-ups with insurance companies</li>
                    <li>• Recommend specific policies or plans</li>
                  </ul>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <p className="text-slate-800 font-semibold mb-2">We DO:</p>
                  <ul className="text-slate-700 text-sm space-y-1">
                    <li>• Provide educational content</li>
                    <li>• Explain financial concepts</li>
                    <li>• Offer educational calculators</li>
                    <li>• Share general information</li>
                    <li>• Help you understand options</li>
                    <li>• Empower informed decisions</li>
                  </ul>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We do not endorse, promote, or recommend any specific insurance company, mutual fund, 
                investment product, financial institution, or service provider. Any mention of 
                companies, products, or services is purely for educational purposes to help users 
                understand concepts, not as an endorsement or recommendation.
              </p>
            </CardContent>
          </Card>

          {/* 4. Accuracy of Information */}
          <Card id="accuracy-of-information">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <RefreshCw className="h-5 w-5 text-purple-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">4. Accuracy of Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                While we strive to provide accurate, up-to-date, and reliable information, 
                FinanceTaxGuru makes no representations or warranties of any kind, express or 
                implied, about the completeness, accuracy, reliability, suitability, or availability 
                of the information, products, services, or related graphics contained on this Website.
              </p>
              <Alert className="mt-4 bg-amber-50 border-amber-200">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <AlertTitle className="text-amber-800 font-semibold">Important Limitations</AlertTitle>
                <AlertDescription className="text-amber-700">
                  <ul className="mt-2 space-y-1 list-disc list-inside">
                    <li>Financial laws and regulations change frequently</li>
                    <li>Tax slabs and rules are updated by the government</li>
                    <li>Insurance regulations may be revised</li>
                    <li>Market conditions affect investment information</li>
                    <li>Information may become outdated without notice</li>
                  </ul>
                </AlertDescription>
              </Alert>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We undertake reasonable efforts to update information regularly, but we cannot 
                guarantee that all information reflects the most current legal requirements, 
                tax rates, or regulatory guidelines. Users are strongly encouraged to verify 
                all information with official sources and qualified professionals before making 
                any decisions based on the content provided.
              </p>
            </CardContent>
          </Card>

          {/* 5. External Links */}
          <Card id="external-links">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <ExternalLink className="h-5 w-5 text-orange-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">5. External Links and Third-Party Content</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                This Website may contain links to external websites, resources, and third-party 
                content for the convenience of users. FinanceTaxGuru has no control over the 
                nature, content, and availability of those sites. The inclusion of any links 
                does not necessarily imply a recommendation or endorsement of the views 
                expressed within them.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mt-4">
                <p className="text-slate-800 font-semibold mb-2">Regarding third-party content, we:</p>
                <ul className="text-slate-700 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    Do not verify the accuracy of third-party content
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    Are not responsible for third-party privacy practices
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    Cannot guarantee the security of external websites
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    Do not endorse products or services on linked sites
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Users should review the terms and conditions and privacy policies of any 
                third-party websites they visit. FinanceTaxGuru shall not be liable for any 
                loss or damage arising from the use of external links or reliance on third-party content.
              </p>
            </CardContent>
          </Card>

          {/* 6. Professional Consultation */}
          <Card id="professional-consultation">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                  <UserCheck className="h-5 w-5 text-teal-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">6. Professional Consultation Recommended</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                Before making any financial decisions, including but not limited to purchasing 
                insurance, investing in mutual funds, tax planning, or any other financial 
                commitment, we strongly recommend consulting with qualified professionals:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-800 mb-2">For Tax Matters:</p>
                  <ul className="text-slate-600 text-sm space-y-1">
                    <li>• Chartered Accountants (CA)</li>
                    <li>• Tax consultants and advisors</li>
                    <li>• Certified Public Accountants</li>
                  </ul>
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-800 mb-2">For Insurance:</p>
                  <ul className="text-slate-600 text-sm space-y-1">
                    <li>• IRDAI-licensed insurance advisors</li>
                    <li>• Insurance brokers registered with IRDAI</li>
                    <li>• Insurance company representatives</li>
                  </ul>
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-800 mb-2">For Investments:</p>
                  <ul className="text-slate-600 text-sm space-y-1">
                    <li>• SEBI-registered investment advisors</li>
                    <li>• Certified Financial Planners (CFP)</li>
                    <li>• Registered mutual fund distributors</li>
                  </ul>
                </div>
                <div className="border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-800 mb-2">For Legal Matters:</p>
                  <ul className="text-slate-600 text-sm space-y-1">
                    <li>• Advocates and legal professionals</li>
                    <li>• Estate planning attorneys</li>
                    <li>• Company secretaries</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 7. Regulatory Compliance */}
          <Card id="regulatory-compliance">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Scale className="h-5 w-5 text-indigo-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">7. Regulatory Compliance Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                FinanceTaxGuru operates as an educational platform and is not regulated by 
                financial regulatory bodies as we do not provide financial services or products. 
                However, we recognize and respect the regulatory framework in India:
              </p>
              
              <div className="mt-6 space-y-4">
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="bg-slate-100">IRDAI</Badge>
                    <p className="font-semibold text-slate-800">Insurance Regulatory and Development Authority of India</p>
                  </div>
                  <p className="text-slate-600 text-sm">
                    We are not licensed by IRDAI as an insurance agent, broker, or intermediary. 
                    We do not sell, solicit, or negotiate insurance contracts. All insurance-related 
                    information is purely educational. For purchasing insurance, please approach 
                    IRDAI-licensed agents, brokers, or insurance companies directly.
                  </p>
                </div>

                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="bg-slate-100">SEBI</Badge>
                    <p className="font-semibold text-slate-800">Securities and Exchange Board of India</p>
                  </div>
                  <p className="text-slate-600 text-sm">
                    We are not registered with SEBI as an investment advisor, portfolio manager, 
                    or any other regulated entity. We do not provide investment advice, manage 
                    portfolios, or recommend securities. Investment-related content is educational only.
                  </p>
                </div>

                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="bg-slate-100">Income Tax Department</Badge>
                    <p className="font-semibold text-slate-800">Government of India</p>
                  </div>
                  <p className="text-slate-600 text-sm">
                    Tax-related information provided on this Website is for general educational 
                    purposes and should not be considered as professional tax advice. Tax laws 
                    are subject to change, and individual circumstances vary. For official 
                    information, please refer to the Income Tax Department website (incometax.gov.in).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 8. Limitation of Liability */}
          <Card id="limitation-of-liability">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Gavel className="h-5 w-5 text-red-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">8. Limitation of Liability</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                To the maximum extent permitted by applicable law, FinanceTaxGuru, its owners, 
                operators, authors, contributors, and affiliates shall not be liable for any 
                direct, indirect, incidental, special, consequential, or punitive damages, 
                including but not limited to:
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
                <ul className="text-red-800 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    Financial losses arising from investment decisions
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    Loss of profits, income, or business opportunities
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    Damages from reliance on information provided
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    Penalties or fines from tax-related decisions
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    Losses from insurance purchase decisions
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    Any other damages arising from use of this Website
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-4">
                This limitation applies regardless of the legal theory under which such damages 
                are sought, including breach of contract, tort (including negligence), strict 
                liability, or any other theory. Some jurisdictions do not allow the exclusion 
                or limitation of certain types of damages, so the above limitations may not 
                apply to you to the extent prohibited by law.
              </p>
            </CardContent>
          </Card>

          {/* 9. AI-Generated Content Disclosure */}
          <Card id="ai-generated-content">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-violet-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">9. AI-Generated Content Disclosure</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                FinanceTaxGuru may utilize artificial intelligence (AI) technologies, including 
                but not limited to large language models and automated content generation tools, 
                to assist in the creation, editing, and updating of content on this Website.
              </p>
              <Alert className="mt-4 bg-violet-50 border-violet-200">
                <Bot className="h-4 w-4 text-violet-600" />
                <AlertTitle className="text-violet-800 font-semibold">AI Assistance Notice</AlertTitle>
                <AlertDescription className="text-violet-700">
                  Some content on this Website may be AI-assisted or AI-generated. While we 
                  strive for accuracy, AI-generated content may contain errors, inaccuracies, 
                  or outdated information. Always verify critical information with official sources.
                </AlertDescription>
              </Alert>
              <div className="mt-4 space-y-3">
                <p className="text-muted-foreground">
                  <strong>What this means for you:</strong>
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>AI tools help us create and update content more efficiently</li>
                  <li>Human review is conducted, but errors may still occur</li>
                  <li>AI-generated content should be verified before making decisions</li>
                  <li>The AI models used have knowledge cutoffs and may not reflect recent changes</li>
                  <li>Complex queries should be directed to qualified professionals</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* 10. User Responsibility */}
          <Card id="user-responsibility">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center">
                  <User className="h-5 w-5 text-slate-700" />
                </div>
                <CardTitle className="text-xl md:text-2xl">10. User Responsibility</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using FinanceTaxGuru, you acknowledge and accept the following responsibilities:
              </p>
              <div className="mt-4 space-y-4">
                <div className="border-l-4 border-slate-400 pl-4">
                  <p className="font-semibold text-slate-800">Verification</p>
                  <p className="text-slate-600 text-sm">
                    You are responsible for verifying all information with official sources, 
                    qualified professionals, and current regulations before making any financial decisions.
                  </p>
                </div>
                <div className="border-l-4 border-slate-400 pl-4">
                  <p className="font-semibold text-slate-800">Professional Guidance</p>
                  <p className="text-slate-600 text-sm">
                    You understand the importance of seeking professional advice from qualified 
                    advisors, accountants, legal professionals, and financial planners for your specific situation.
                  </p>
                </div>
                <div className="border-l-4 border-slate-400 pl-4">
                  <p className="font-semibold text-slate-800">Due Diligence</p>
                  <p className="text-slate-600 text-sm">
                    You agree to conduct your own due diligence before purchasing insurance, 
                    investing, or making tax-related decisions based on information from this Website.
                  </p>
                </div>
                <div className="border-l-4 border-slate-400 pl-4">
                  <p className="font-semibold text-slate-800">Risk Acceptance</p>
                  <p className="text-slate-600 text-sm">
                    You acknowledge that financial decisions involve risks and that you are 
                    solely responsible for the outcomes of any decisions you make.
                  </p>
                </div>
                <div className="border-l-4 border-slate-400 pl-4">
                  <p className="font-semibold text-slate-800">Applicable Laws</p>
                  <p className="text-slate-600 text-sm">
                    You agree to comply with all applicable laws and regulations in your 
                    jurisdiction when making financial decisions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator className="my-8" />

          {/* Final Acknowledgment */}
          <div className="bg-slate-100 rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Acknowledgment</h2>
            <p className="text-slate-600">
              By using FinanceTaxGuru, you acknowledge that you have read, understood, and agree 
              to be bound by this Disclaimer. If you do not agree with any part of this Disclaimer, 
              please do not use this Website.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span>Last Updated: {lastUpdated}</span>
              <span>•</span>
              <span>Version 1.0</span>
              <span>•</span>
              <span>FinanceTaxGuru © {new Date().getFullYear()}</span>
            </div>
          </div>

          {/* Contact Information */}
          <Card className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-2">Questions About This Disclaimer?</h2>
              <p className="text-slate-300 text-sm">
                If you have any questions or concerns about this Disclaimer or the content on 
                FinanceTaxGuru, please contact us through our website&apos;s contact form. We are 
                committed to transparency and welcome your feedback.
              </p>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
