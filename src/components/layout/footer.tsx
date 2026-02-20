import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  Heart,
  Receipt,
  TrendingUp,
  Calculator,
  BookOpen,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

const footerLinks = {
  insuranceEducation: {
    title: "Insurance Education",
    icon: Shield,
    color: "#1e40af",
    links: [
      { href: "/term-insurance", label: "Term Insurance Guide" },
      { href: "/term-insurance/how-much-cover", label: "Coverage Calculation" },
      { href: "/term-insurance/riders", label: "Understanding Riders" },
      { href: "/term-insurance/claim-settlement-ratio", label: "Claim Ratios" },
      { href: "/health-insurance", label: "Health Insurance Guide" },
      { href: "/health-insurance/waiting-period", label: "Waiting Periods" },
      { href: "/health-insurance/claim-process", label: "Claim Process" },
    ],
  },
  taxEducation: {
    title: "Tax Education",
    icon: Receipt,
    color: "#059669",
    links: [
      { href: "/tax", label: "Complete Tax Guide" },
      { href: "/tax/old-vs-new-regime", label: "Tax Regimes" },
      { href: "/tax/income-tax-slabs", label: "Tax Slabs" },
      { href: "/tax/section-80c", label: "Section 80C" },
      { href: "/tax/section-80d", label: "Section 80D" },
      { href: "/tax/capital-gains-shares", label: "Capital Gains" },
      { href: "/tax/how-to-save-tax-legally", label: "Tax Saving Tips" },
    ],
  },
  personalFinance: {
    title: "Personal Finance",
    icon: TrendingUp,
    color: "#7c3aed",
    links: [
      { href: "/investing", label: "Finance Basics" },
      { href: "/investing/what-is-sip", label: "What is SIP" },
      { href: "/investing/emergency-fund", label: "Emergency Fund" },
      { href: "/investing/retirement-planning", label: "Retirement Planning" },
      { href: "/investing/how-much-to-save", label: "Savings Guidelines" },
      { href: "/investing/common-mistakes", label: "Common Mistakes" },
    ],
  },
  calculators: {
    title: "Educational Tools",
    icon: Calculator,
    color: "#ea580c",
    links: [
      { href: "/tools/term-coverage-calculator", label: "Coverage Estimator" },
      { href: "/tools/health-coverage-estimator", label: "Health Coverage Estimator" },
      { href: "/tools/sip-return-calculator", label: "SIP Calculator" },
      { href: "/tools/emi-calculator", label: "EMI Calculator" },
      { href: "/tools/tax-saving-planner", label: "Tax Planner" },
      { href: "/tools/financial-health-check", label: "Financial Health Check" },
    ],
  },
};

const officialResources = [
  { label: "Income Tax Department", url: "https://www.incometax.gov.in/", icon: ExternalLink },
  { label: "IRDAI", url: "https://www.irdai.gov.in/", icon: ExternalLink },
  { label: "SEBI Investor Education", url: "https://www.sebi.gov.in/", icon: ExternalLink },
  { label: "RBI Financial Education", url: "https://rbi.org.in/", icon: ExternalLink },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#1e40af] to-[#059669]">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl">
                <span className="text-blue-400">Finance</span>
                <span className="text-emerald-400">Tax</span>
                <span className="text-orange-400">Guru</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs">
              A free educational platform helping Indians understand finance, insurance, 
              and taxation. We provide unbiased information to help you make informed decisions. 
              This is NOT a commercial platform - we do not sell any financial products.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-[#1e40af]" />
                <span>contact@financetaxguru.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-[#ea580c]" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Link Sections */}
          {Object.values(footerLinks).map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="space-y-4">
                <div className="flex items-center gap-2 font-semibold text-white">
                  <Icon className="h-4 w-4" style={{ color: section.color }} />
                  {section.title}
                </div>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Official Resources */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-white mb-4">Official Government Resources</h3>
          <div className="flex flex-wrap gap-4">
            {officialResources.map((resource) => {
              const Icon = resource.icon;
              return (
                <a
                  key={resource.label}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {resource.label}
                  <Icon className="h-3 w-3" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <Separator className="bg-slate-800" />

      {/* Bottom Footer */}
      <div className="container px-4 md:px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} FinanceTaxGuru. Educational content for informational purposes only.
          </p>
          
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span className="text-xs bg-slate-800 px-3 py-1 rounded">
              Not affiliated with any insurance company or financial institution
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm text-slate-400">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-slate-800/50 rounded-lg">
          <p className="text-xs text-slate-500 text-center mb-2">
            <strong>Disclaimer:</strong> The information provided on this website is for general educational purposes only. 
            We do not provide financial advice, sell insurance, or offer any financial products. 
            Always consult with a qualified financial advisor or tax professional before making any financial decisions. 
            Information may not reflect the most current regulations. Verify all information from official sources.
          </p>
          <p className="text-xs text-slate-600 text-center">
            <strong>AI Disclosure:</strong> Some content on this website may be created or assisted by AI tools and reviewed by our editorial team.
          </p>
        </div>
      </div>
    </footer>
  );
}
