import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  CheckCircle,
  XCircle,
  Scale,
  Shield,
  Mail,
  Calendar,
  AlertTriangle,
  BookOpen,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service - FinanceTaxGuru",
  description:
    "Terms of Service for FinanceTaxGuru - a free educational platform for financial literacy in India. Learn about our service terms, user responsibilities, and educational content usage.",
  keywords: [
    "terms of service",
    "terms and conditions",
    "FinanceTaxGuru terms",
    "educational platform terms",
    "financial education India",
    "user agreement",
  ],
  openGraph: {
    title: "Terms of Service - FinanceTaxGuru",
    description:
      "Terms of Service for FinanceTaxGuru - a free educational platform for financial literacy in India.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://financetaxguru.com/terms-of-service",
  },
};

const lastUpdated = "January 15, 2025";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white">
        <div className="container px-4 md:px-6 py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">
              <FileText className="h-3 w-3 mr-1" />
              Legal Document
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Terms of Service
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-6">
              Please read these terms carefully before using FinanceTaxGuru, your free
              educational resource for financial literacy in India.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-blue-200">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Last Updated: {lastUpdated}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Governed by Indian Law</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="container px-4 md:px-6 py-4">
          <div className="max-w-4xl mx-auto flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <strong>Important:</strong> FinanceTaxGuru is an educational platform only. We do
              not provide financial advice, sell insurance, or recommend specific products. By
              using this website, you agree to these terms.
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Table of Contents */}
          <Card className="mb-10">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#1e40af]" />
                Table of Contents
              </h2>
              <nav className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {[
                  { id: "acceptance", title: "1. Acceptance of Terms" },
                  { id: "description", title: "2. Description of Service" },
                  { id: "responsibilities", title: "3. User Responsibilities" },
                  { id: "intellectual-property", title: "4. Intellectual Property" },
                  { id: "permitted-use", title: "5. Permitted Use" },
                  { id: "prohibited", title: "6. Prohibited Activities" },
                  { id: "disclaimer", title: "7. Disclaimer of Warranties" },
                  { id: "liability", title: "8. Limitation of Liability" },
                  { id: "indemnification", title: "9. Indemnification" },
                  { id: "governing-law", title: "10. Governing Law" },
                  { id: "changes", title: "11. Changes to Terms" },
                  { id: "contact", title: "12. Contact Information" },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="text-sm text-[#1e40af] hover:underline py-1"
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </CardContent>
          </Card>

          {/* Terms Content */}
          <div className="prose prose-slate max-w-none">
            {/* Section 1: Acceptance of Terms */}
            <section id="acceptance" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      1
                    </span>
                    Acceptance of Terms
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      By accessing and using FinanceTaxGuru (&quot;the Website&quot;, &quot;the Service&quot;, or
                      &quot;the Platform&quot;), you (&quot;the User&quot;, &quot;you&quot;, or &quot;your&quot;) acknowledge that you have
                      read, understood, and agree to be bound by these Terms of Service
                      (&quot;Terms&quot;). If you do not agree with any part of these Terms, you must not
                      use the Website.
                    </p>
                    <p>
                      These Terms constitute a legally binding agreement between you and
                      FinanceTaxGuru regarding your use of the Website. Your continued use of the
                      Website following any changes to these Terms indicates your acceptance of
                      those changes.
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                      <p className="text-blue-800 text-sm">
                        <strong>For Educational Use Only:</strong> By using this Website, you
                        confirm that you understand that the content provided is for educational
                        purposes only and should not be considered as professional financial
                        advice.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 2: Description of Service */}
            <section id="description" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      2
                    </span>
                    Description of Service
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      FinanceTaxGuru is a <strong>free educational platform</strong> dedicated to
                      improving financial literacy among Indians. Our mission is to provide
                      accessible, unbiased knowledge about personal finance, insurance concepts,
                      and taxation without any commercial agenda.
                    </p>

                    <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                      What We Provide:
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Educational Articles:</strong> Comprehensive guides on term
                          insurance, health insurance, income tax, investments, and personal
                          finance concepts.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Financial Calculators:</strong> Educational tools to help you
                          understand how various financial calculations work.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>FAQs and Glossary:</strong> Clear explanations of financial
                          terms and answers to common questions.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Learning Resources:</strong> Structured learning paths for
                          beginners to advanced learners.
                        </span>
                      </li>
                    </ul>

                    <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                      What We Do NOT Provide:
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>We do not sell insurance policies or financial products.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>We do not provide personalized financial advice.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>We do not recommend specific insurance companies or products.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span>We do not collect commissions or referral fees from any entity.</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 3: User Responsibilities */}
            <section id="responsibilities" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      3
                    </span>
                    User Responsibilities
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      As a user of FinanceTaxGuru, you have certain responsibilities when using
                      our educational platform:
                    </p>

                    <div className="space-y-4">
                      <div className="border-l-4 border-[#1e40af] pl-4">
                        <h4 className="font-semibold text-foreground">Educational Purpose</h4>
                        <p>
                          Use the content for learning and educational purposes only. The
                          information should not be treated as professional financial, legal, or
                          tax advice.
                        </p>
                      </div>

                      <div className="border-l-4 border-[#1e40af] pl-4">
                        <h4 className="font-semibold text-foreground">Professional Consultation</h4>
                        <p>
                          Always consult qualified professionals (financial advisors, tax
                          consultants, insurance advisors) before making any financial decisions
                          based on information from this Website.
                        </p>
                      </div>

                      <div className="border-l-4 border-[#1e40af] pl-4">
                        <h4 className="font-semibold text-foreground">Accuracy Verification</h4>
                        <p>
                          While we strive for accuracy, you should verify critical information
                          with official sources like the Income Tax Department, IRDAI, SEBI, or
                          relevant government authorities.
                        </p>
                      </div>

                      <div className="border-l-4 border-[#1e40af] pl-4">
                        <h4 className="font-semibold text-foreground">Lawful Use</h4>
                        <p>
                          Use the Website only for lawful purposes and in accordance with all
                          applicable laws and regulations of India.
                        </p>
                      </div>

                      <div className="border-l-4 border-[#1e40af] pl-4">
                        <h4 className="font-semibold text-foreground">Account Security</h4>
                        <p>
                          If you create an account (where applicable), you are responsible for
                          maintaining the confidentiality of your login credentials.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 4: Intellectual Property */}
            <section id="intellectual-property" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      4
                    </span>
                    Intellectual Property
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      All content on FinanceTaxGuru is protected by intellectual property rights:
                    </p>

                    <h3 className="text-lg font-semibold text-foreground mt-4 mb-3">
                      Ownership of Content
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          All articles, guides, tutorials, calculators, graphics, logos, and
                          other content on the Website are the property of FinanceTaxGuru or its
                          content providers.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          The Website&apos;s design, layout, look, and feel are protected by
                          copyright, trademark, and other intellectual property laws of India.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          &quot;FinanceTaxGuru&quot; and associated logos are trademarks of the Website.
                        </span>
                      </li>
                    </ul>

                    <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                      Third-Party Content
                    </h3>
                    <p>
                      Some content may include references to third-party sources, government
                      websites, or external resources. Such content remains the property of their
                      respective owners. We acknowledge and respect all third-party intellectual
                      property rights.
                    </p>

                    <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                      User-Generated Content
                    </h3>
                    <p>
                      If you submit any content (such as comments or feedback) to the Website,
                      you grant FinanceTaxGuru a non-exclusive, royalty-free, perpetual license
                      to use, reproduce, and display such content for educational purposes.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 5: Permitted Use */}
            <section id="permitted-use" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      5
                    </span>
                    Permitted Use
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      We encourage the educational use of our content. Here&apos;s what you are
                      permitted to do:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          Permitted Activities
                        </h4>
                        <ul className="space-y-2 text-sm text-green-700">
                          <li>• Read and learn from all educational content</li>
                          <li>• Use calculators for educational purposes</li>
                          <li>• Share links to our articles with others</li>
                          <li>• Print content for personal, non-commercial use</li>
                          <li>• Reference our content with proper attribution</li>
                          <li>• Use content for academic or research purposes</li>
                        </ul>
                      </div>

                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                          <XCircle className="h-5 w-5" />
                          Requires Permission
                        </h4>
                        <ul className="space-y-2 text-sm text-red-700">
                          <li>• Reproducing content in publications</li>
                          <li>• Creating derivative works</li>
                          <li>• Using content for commercial purposes</li>
                          <li>• Distributing copies at scale</li>
                          <li>• Incorporating into paid courses or materials</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                      <p className="text-blue-800 text-sm">
                        <strong>Attribution Requirement:</strong> When sharing or referencing our
                        content, please provide proper attribution to FinanceTaxGuru with a link
                        to the original source.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 6: Prohibited Activities */}
            <section id="prohibited" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      6
                    </span>
                    Prohibited Activities
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      To protect the integrity of our educational platform, the following
                      activities are strictly prohibited:
                    </p>

                    <div className="space-y-4">
                      <div className="border-l-4 border-red-500 pl-4">
                        <h4 className="font-semibold text-foreground">Unauthorized Use</h4>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• Copying, scraping, or downloading content at scale without permission</li>
                          <li>• Reproducing content without proper attribution</li>
                          <li>• Using content for commercial purposes without authorization</li>
                        </ul>
                      </div>

                      <div className="border-l-4 border-red-500 pl-4">
                        <h4 className="font-semibold text-foreground">Technical Interference</h4>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• Attempting to hack, disrupt, or damage the Website</li>
                          <li>• Using automated bots or scripts to access the Website</li>
                          <li>• Interfering with the Website&apos;s security measures</li>
                        </ul>
                      </div>

                      <div className="border-l-4 border-red-500 pl-4">
                        <h4 className="font-semibold text-foreground">Misrepresentation</h4>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• Claiming our content as your own</li>
                          <li>• Misrepresenting your affiliation with FinanceTaxGuru</li>
                          <li>• Using our content to mislead others</li>
                        </ul>
                      </div>

                      <div className="border-l-4 border-red-500 pl-4">
                        <h4 className="font-semibold text-foreground">Illegal Activities</h4>
                        <ul className="mt-2 space-y-1 text-sm">
                          <li>• Using the Website for any unlawful purpose</li>
                          <li>• Violating any Indian laws or regulations</li>
                          <li>• Infringing on others&apos; intellectual property rights</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
                      <p className="text-red-800 text-sm">
                        <strong>Consequences:</strong> Violation of these prohibitions may result
                        in termination of your access to the Website and potential legal action
                        under applicable Indian laws.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 7: Disclaimer of Warranties */}
            <section id="disclaimer" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      7
                    </span>
                    Disclaimer of Warranties
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      FinanceTaxGuru provides educational content on an &quot;as is&quot; and &quot;as
                      available&quot; basis. Please understand the following:
                    </p>

                    <div className="space-y-4">
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <h4 className="font-semibold text-amber-800 mb-2">Educational Content Only</h4>
                        <p className="text-sm text-amber-700">
                          All content on this Website is provided for educational and
                          informational purposes only. It is not intended to be and should not be
                          construed as professional financial, legal, tax, or investment advice.
                        </p>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <h4 className="font-semibold text-amber-800 mb-2">No Professional Advice</h4>
                        <p className="text-sm text-amber-700">
                          The content does not create any professional-client relationship. You
                          should not rely on the information as a substitute for professional
                          advice from qualified financial advisors, tax consultants, or legal
                          professionals.
                        </p>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <h4 className="font-semibold text-amber-800 mb-2">Accuracy and Completeness</h4>
                        <p className="text-sm text-amber-700">
                          While we make reasonable efforts to ensure accuracy, we do not warrant
                          that the content is error-free, complete, or current. Tax laws,
                          regulations, and financial products change frequently.
                        </p>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <h4 className="font-semibold text-amber-800 mb-2">No Guarantee of Results</h4>
                        <p className="text-sm text-amber-700">
                          We do not guarantee any specific results from applying the information
                          on this Website. Financial decisions involve risks and should be made
                          after careful consideration of your individual circumstances.
                        </p>
                      </div>
                    </div>

                    <p className="mt-4">
                      <strong>THE WEBSITE AND ALL CONTENT ARE PROVIDED &quot;AS IS&quot; WITHOUT ANY
                      WARRANTIES, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES
                      OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
                      NON-INFRINGEMENT.</strong>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 8: Limitation of Liability */}
            <section id="liability" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      8
                    </span>
                    Limitation of Liability
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      To the maximum extent permitted by Indian law, FinanceTaxGuru shall not be
                      liable for:
                    </p>

                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#1e40af] mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Financial Decisions:</strong> Any financial losses, damages, or
                          consequences resulting from decisions made based on content from this
                          Website.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#1e40af] mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Information Accuracy:</strong> Any errors, omissions, or
                          inaccuracies in the content provided on the Website.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#1e40af] mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Service Availability:</strong> Any interruption, suspension, or
                          discontinuation of the Website or any part thereof.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#1e40af] mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Third-Party Links:</strong> Any content, products, or services
                          available on third-party websites linked from FinanceTaxGuru.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#1e40af] mt-2 flex-shrink-0"></div>
                        <span>
                          <strong>Technical Issues:</strong> Any technical problems, viruses, or
                          other harmful components that may affect your device through use of the
                          Website.
                        </span>
                      </li>
                    </ul>

                    <div className="bg-slate-100 rounded-lg p-4 mt-4">
                      <p className="text-sm">
                        <strong>Maximum Liability:</strong> In no event shall FinanceTaxGuru&apos;s
                        total liability to you for all claims exceed ₹1,000 (One Thousand Indian
                        Rupees), regardless of the nature of the claim or the legal theory under
                        which it is brought.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 9: Indemnification */}
            <section id="indemnification" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      9
                    </span>
                    Indemnification
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      You agree to indemnify, defend, and hold harmless FinanceTaxGuru, its
                      operators, contributors, and affiliates from and against any claims,
                      damages, losses, liabilities, and expenses (including reasonable
                      attorney&apos;s fees) arising out of or relating to:
                    </p>

                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Scale className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>Your use of the Website or violation of these Terms</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Scale className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          Your violation of any rights of another party, including intellectual
                          property rights
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Scale className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>Any content you submit or post on the Website</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Scale className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          Your violation of any applicable laws, rules, or regulations of India
                        </span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 10: Governing Law */}
            <section id="governing-law" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      10
                    </span>
                    Governing Law
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      These Terms of Service shall be governed by and construed in accordance
                      with the laws of India, without regard to its conflict of law provisions.
                    </p>

                    <h3 className="text-lg font-semibold text-foreground mt-4 mb-3">
                      Jurisdiction and Dispute Resolution
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Exclusive Jurisdiction:</strong> Any disputes arising from
                          these Terms or your use of the Website shall be subject to the
                          exclusive jurisdiction of the courts in New Delhi, India.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Applicable Laws:</strong> The Information Technology Act, 2000,
                          the Consumer Protection Act, 2019, and other applicable Indian laws
                          shall govern these Terms.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Interpretation:</strong> These Terms shall be interpreted in
                          accordance with the laws of India as they apply to contracts wholly
                          performed within India.
                        </span>
                      </li>
                    </ul>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                      <p className="text-blue-800 text-sm">
                        <strong>Note:</strong> If any provision of these Terms is found to be
                        unenforceable under Indian law, the remaining provisions shall continue
                        in full force and effect.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 11: Changes to Terms */}
            <section id="changes" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      11
                    </span>
                    Changes to Terms
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      FinanceTaxGuru reserves the right to modify, update, or revise these Terms
                      of Service at any time without prior notice. Changes may be necessary to:
                    </p>

                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>Comply with changes in Indian laws and regulations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>Address new features or services on the Website</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>Improve clarity and user experience</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span>Protect the Website and its users</span>
                      </li>
                    </ul>

                    <h3 className="text-lg font-semibold text-foreground mt-4 mb-3">
                      How We Notify Changes
                    </h3>
                    <p>
                      When we make material changes to these Terms, we will:
                    </p>
                    <ul className="space-y-2 mt-2">
                      <li className="flex items-start gap-2">
                        <Calendar className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>Update the &quot;Last Updated&quot; date at the top of this page</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Calendar className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <span>
                          Post a notice on the Website&apos;s homepage for significant changes
                        </span>
                      </li>
                    </ul>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
                      <p className="text-amber-800 text-sm">
                        <strong>Your Responsibility:</strong> It is your responsibility to
                        periodically review these Terms. Your continued use of the Website after
                        any changes indicates your acceptance of the modified Terms.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Section 12: Contact Information */}
            <section id="contact" className="mb-10">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#1e40af]">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e40af] text-white text-sm font-bold">
                      12
                    </span>
                    Contact Information
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      If you have any questions, concerns, or feedback regarding these Terms of
                      Service or our Website, please contact us:
                    </p>

                    <div className="bg-slate-50 rounded-lg p-6 space-y-4">
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-foreground">Email</h4>
                          <a
                            href="mailto:contact@financetaxguru.com"
                            className="text-[#1e40af] hover:underline"
                          >
                            contact@financetaxguru.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-foreground">Location</h4>
                          <p>India</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <BookOpen className="h-5 w-5 text-[#1e40af] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-foreground">Website</h4>
                          <a
                            href="https://financetaxguru.com"
                            className="text-[#1e40af] hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            https://financetaxguru.com
                          </a>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm mt-4">
                      We aim to respond to all legitimate inquiries within 7-10 business days.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Final Agreement Statement */}
            <Card className="bg-[#1e40af] text-white">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Agreement Acknowledgment</h2>
                <p className="text-blue-100">
                  By using FinanceTaxGuru, you acknowledge that you have read, understood, and
                  agree to be bound by these Terms of Service. You also acknowledge that you
                  understand this is an educational platform and that the content should not be
                  treated as professional financial advice.
                </p>
              </CardContent>
            </Card>

            {/* Related Links */}
            <div className="mt-10">
              <Separator className="mb-6" />
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/"
                  className="text-[#1e40af] hover:underline text-sm flex items-center gap-1"
                >
                  ← Back to Home
                </Link>
                <span className="text-muted-foreground">|</span>
                <span className="text-sm text-muted-foreground">
                  Also see: Privacy Policy (coming soon)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
