"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  Cookie,
  BarChart3,
  Lock,
  Users,
  Baby,
  FileText,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  Database,
  Eye,
} from "lucide-react";

// Metadata is defined in layout.tsx for server-side rendering

const lastUpdated = "January 15, 2025";

const sections = [
  {
    id: "information-collected",
    title: "Information We Collect",
    icon: Database,
    content: `As an educational platform focused on providing free financial knowledge, we maintain a minimal data collection approach. We do not require user registration, accounts, or personal information to access our content.`,
    subsections: [
      {
        title: "Automatically Collected Information",
        items: [
          "Browser type and version",
          "Operating system",
          "Pages visited and time spent on pages",
          "Referring website (how you found us)",
          "General geographic location (country/city level)",
          "Device type (desktop/mobile)",
        ],
      },
      {
        title: "Information We Do NOT Collect",
        items: [
          "Personal identification details (name, email, phone)",
          "Financial information or account numbers",
          "User accounts or login credentials",
          "Payment information (we don't sell anything)",
          "Health or sensitive personal data",
          "Location data beyond city/country level",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Information",
    icon: Eye,
    content: `The limited information we collect is used solely to improve our educational content and understand how visitors interact with our website. We are committed to transparency about our data practices.`,
    subsections: [
      {
        title: "Primary Uses",
        items: [
          "Improving website content and user experience",
          "Understanding which topics are most helpful to visitors",
          "Analyzing traffic patterns to optimize site performance",
          "Identifying and fixing technical issues",
          "Ensuring website security and preventing abuse",
        ],
      },
      {
        title: "What We Do NOT Do With Your Data",
        items: [
          "Sell or rent personal information to third parties",
          "Use data for targeted advertising",
          "Share individual user data with marketers",
          "Create user profiles for commercial purposes",
          "Track users across other websites",
        ],
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Tracking Technologies",
    icon: Cookie,
    content: `We use cookies and similar technologies to enhance your browsing experience and analyze website traffic. You can control cookie preferences through your browser settings.`,
    subsections: [
      {
        title: "Types of Cookies We Use",
        items: [
          "Essential Cookies: Required for basic website functionality",
          "Analytics Cookies: Help us understand how visitors use our site",
          "Preference Cookies: Remember your settings and preferences",
        ],
      },
      {
        title: "Managing Cookies",
        items: [
          "Most browsers allow you to control cookies through settings",
          "You can delete cookies at any time",
          "Disabling cookies may affect website functionality",
          "Browser 'Do Not Track' signals are respected where applicable",
        ],
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    icon: BarChart3,
    content: `We use select third-party services to operate and improve our educational platform. These services have their own privacy policies, and we encourage you to review them.`,
    subsections: [
      {
        title: "Services We May Use",
        items: [
          "Google Analytics: Website traffic analysis (anonymized)",
          "Google Search Console: Search performance monitoring",
          "CDN Services: Content delivery for faster loading",
          "Hosting Provider: Secure website hosting infrastructure",
        ],
      },
      {
        title: "Third-Party Commitments",
        items: [
          "We configure analytics to anonymize IP addresses",
          "We do not enable advertising features in analytics",
          "Third-party services process data per their privacy policies",
          "We regularly review third-party data practices",
        ],
      },
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    icon: Lock,
    content: `We implement appropriate technical and organizational measures to protect any information processed through our website.`,
    subsections: [
      {
        title: "Security Measures",
        items: [
          "HTTPS encryption for all data transmission",
          "Regular security updates and monitoring",
          "Secure hosting infrastructure",
          "Limited access to analytics data",
          "Regular review of security practices",
        ],
      },
      {
        title: "Data Retention",
        items: [
          "Analytics data retained for up to 26 months",
          "Server logs retained for up to 90 days",
          "No personal data is stored long-term",
          "Data is automatically anonymized or deleted per retention policies",
        ],
      },
    ],
  },
  {
    id: "user-rights",
    title: "User Rights",
    icon: Users,
    content: `As a visitor to our educational platform, you have certain rights regarding your data. While we collect minimal information, we are committed to supporting these rights.`,
    subsections: [
      {
        title: "Your Rights Include",
        items: [
          "Right to Access: Request information about data we hold",
          "Right to Rectification: Correct inaccurate data",
          "Right to Erasure: Request deletion of your data",
          "Right to Restrict Processing: Limit how we use your data",
          "Right to Data Portability: Receive your data in a portable format",
          "Right to Object: Object to certain processing activities",
        ],
      },
      {
        title: "Exercising Your Rights",
        items: [
          "Contact us using the information provided below",
          "We will respond within 30 days of your request",
          "No fee for most requests under data protection laws",
          "We may require verification of identity for certain requests",
        ],
      },
    ],
  },
  {
    id: "children-privacy",
    title: "Children's Privacy",
    icon: Baby,
    content: `Our educational platform is designed for general audiences seeking financial knowledge. We do not knowingly collect personal information from children under 18 years of age.`,
    subsections: [
      {
        title: "Our Approach",
        items: [
          "No account registration required for any user",
          "No personal data collection from any visitor",
          "Content is educational and appropriate for all ages",
          "No marketing or advertising targeted at children",
        ],
      },
      {
        title: "Parental Guidance",
        items: [
          "Parents are encouraged to supervise children's online activities",
          "If you believe a child has shared personal information, contact us",
          "We will promptly remove any inadvertently collected data",
          "Educational content can be valuable for young learners with guidance",
        ],
      },
    ],
  },
  {
    id: "policy-changes",
    title: "Changes to This Privacy Policy",
    icon: FileText,
    content: `We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. Significant changes will be communicated on this page.`,
    subsections: [
      {
        title: "How We Communicate Changes",
        items: [
          "Updated 'Last Updated' date at the top of this policy",
          "Prominent notice on this page for significant changes",
          "Continued use of the website constitutes acceptance of changes",
          "Historical versions available upon request",
        ],
      },
      {
        title: "What Won't Change",
        items: [
          "Our commitment to minimal data collection",
          "No sale of personal information to third parties",
          "Transparency about our data practices",
          "Focus on providing free educational content",
        ],
      },
    ],
  },
];

const gdprCompliance = [
  "Lawful basis: Legitimate interest for analytics and security",
  "Data minimization: We only collect what is necessary",
  "Purpose limitation: Data used only for stated purposes",
  "Storage limitation: Data retained only as long as necessary",
  "Transparency: Clear information about data practices",
];

const indianCompliance = [
  "Compliance with Information Technology Act, 2000",
  "Adherence to IT (Reasonable Security Practices) Rules, 2011",
  "Alignment with Digital Personal Data Protection Act principles",
  "Data processing within India where applicable",
  "Appropriate security safeguards implemented",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1e40af] to-[#059669] text-white">
        <div className="container px-4 md:px-6 py-16 md:py-20">
          <div className="max-w-4xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">
              <Shield className="h-3 w-3 mr-1" />
              Legal Document
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-6">
              At FinanceTaxGuru, we are committed to protecting your privacy. 
              As an educational platform with no user accounts or product sales, 
              we collect minimal data and maintain transparency about our practices.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <Clock className="h-4 w-4" />
                <span>Last Updated: {lastUpdated}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CheckCircle className="h-4 w-4" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CheckCircle className="h-4 w-4" />
                <span>India Data Protection Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="container px-4 md:px-6 py-8">
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold text-amber-900 mb-2">
                  Key Points
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-amber-800">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-600" />
                    No user registration or accounts required
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-600" />
                    No personal data collection
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-600" />
                    No products sold - purely educational
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-600" />
                    No data shared with marketers
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Table of Contents */}
      <section className="container px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="border-slate-200">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Table of Contents</h2>
              <nav className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#1e40af] transition-colors p-2 rounded-lg hover:bg-slate-50"
                    >
                      <Icon className="h-4 w-4 text-[#1e40af]" />
                      {section.title}
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#1e40af] transition-colors p-2 rounded-lg hover:bg-slate-50"
                >
                  <Mail className="h-4 w-4 text-[#1e40af]" />
                  Contact Information
                </a>
              </nav>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <section className="container px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <article key={section.id} id={section.id} className="scroll-mt-20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1e40af]/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-[#1e40af]" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                    {section.title}
                  </h2>
                </div>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {section.content}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.subsections.map((subsection, subIndex) => (
                    <Card key={subIndex} className="border-slate-200">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-slate-900 mb-4">
                          {subsection.title}
                        </h3>
                        <ul className="space-y-3">
                          {subsection.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start gap-3 text-sm">
                              <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                              <span className="text-slate-600">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {index < sections.length - 1 && (
                  <Separator className="mt-12" />
                )}
              </article>
            );
          })}

          {/* Compliance Sections */}
          <Separator />
          
          <article className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#059669]/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-[#059669]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Regulatory Compliance
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <span className="text-xl">🇪🇺</span>
                    GDPR Compliance
                  </h3>
                  <ul className="space-y-3">
                    {gdprCompliance.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <span className="text-xl">🇮🇳</span>
                    Indian Data Protection Compliance
                  </h3>
                  <ul className="space-y-3">
                    {indianCompliance.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </article>

          <Separator />

          {/* Contact Section */}
          <article id="contact" className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#ea580c]/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-[#ea580c]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Contact Information
              </h2>
            </div>
            
            <Card className="border-slate-200">
              <CardContent className="p-6">
                <p className="text-slate-600 mb-6">
                  If you have any questions about this Privacy Policy or wish to exercise your rights, 
                  please contact us using the information below:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
                      <a 
                        href="mailto:privacy@financetaxguru.com"
                        className="text-[#1e40af] hover:underline"
                      >
                        privacy@financetaxguru.com
                      </a>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">General Inquiries</h3>
                      <a 
                        href="mailto:contact@financetaxguru.com"
                        className="text-[#1e40af] hover:underline"
                      >
                        contact@financetaxguru.com
                      </a>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Response Time</h3>
                      <p className="text-slate-600 text-sm">
                        We aim to respond to all privacy-related inquiries within 30 days.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Location</h3>
                      <p className="text-slate-600 text-sm">
                        FinanceTaxGuru operates from India and serves users globally.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </article>
        </div>
      </section>

      {/* Back to Top & Related Links */}
      <section className="container px-4 md:px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <Separator className="mb-8" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-semibold text-slate-900 mb-2">Related Pages</h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <Link 
                  href="/" 
                  className="text-sm text-[#1e40af] hover:underline"
                >
                  Home
                </Link>
                <Link 
                  href="#" 
                  className="text-sm text-[#1e40af] hover:underline"
                >
                  Disclaimer
                </Link>
                <Link 
                  href="#" 
                  className="text-sm text-[#1e40af] hover:underline"
                >
                  Terms of Use
                </Link>
                <Link 
                  href="#" 
                  className="text-sm text-[#1e40af] hover:underline"
                >
                  About Us
                </Link>
              </div>
            </div>
            
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-[#1e40af] transition-colors"
            >
              <span>Back to Top</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Final Note */}
      <section className="bg-slate-50 border-t">
        <div className="container px-4 md:px-6 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm text-slate-500">
              This Privacy Policy was last updated on {lastUpdated}. 
              By using FinanceTaxGuru, you acknowledge that you have read and understood this policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
