"use client";

import { useState } from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Heart,
  Receipt,
  TrendingUp,
  Calculator,
  Menu,
  BookOpen,
} from "lucide-react";

const insuranceEducationLinks = [
  { href: "/term-insurance", title: "Term Insurance Guide", description: "Complete educational guide on term insurance" },
  { href: "/term-insurance/how-much-cover", title: "Coverage Calculation", description: "Learn how to calculate ideal coverage" },
  { href: "/term-insurance/for-salaried", title: "For Salaried Individuals", description: "Understanding term insurance for employees" },
  { href: "/term-insurance/for-self-employed", title: "For Self Employed", description: "Term insurance for business owners" },
  { href: "/term-insurance/riders", title: "Understanding Riders", description: "Learn about term insurance riders" },
  { href: "/term-insurance/claim-settlement-ratio", title: "Claim Settlement Ratio", description: "Understanding claim ratios and their importance" },
  { href: "/term-insurance/vs-traditional", title: "Term vs Traditional", description: "Compare insurance types educationally" },
  { href: "/term-insurance/mistakes", title: "Common Mistakes", description: "Mistakes to avoid when buying term insurance" },
  { href: "/health-insurance", title: "Health Insurance Guide", description: "Complete guide on health insurance" },
  { href: "/health-insurance/individual-vs-family-floater", title: "Individual vs Family Floater", description: "Understanding plan types" },
  { href: "/health-insurance/for-parents-seniors", title: "Insurance for Seniors", description: "Health insurance for elderly parents" },
  { href: "/health-insurance/waiting-period", title: "Waiting Period Explained", description: "Understanding policy waiting periods" },
  { href: "/health-insurance/claim-process", title: "Claim Process", description: "Step-by-step claim filing guide" },
];

const taxLinks = [
  { href: "/tax", title: "Complete Tax Guide", description: "Comprehensive income tax education" },
  { href: "/tax/old-vs-new-regime", title: "Old vs New Regime", description: "Understanding tax regime comparison" },
  { href: "/tax/income-tax-slabs", title: "Tax Slabs Explained", description: "Current income tax slabs" },
  { href: "/tax/section-80c", title: "Section 80C Guide", description: "Tax saving investments explained" },
  { href: "/tax/section-80d", title: "Section 80D Guide", description: "Health insurance tax benefits" },
  { href: "/tax/salary-tax-calculation", title: "Salary Taxation", description: "How your salary is taxed" },
  { href: "/tax/capital-gains-shares", title: "Capital Gains on Shares", description: "Understanding share market taxation" },
  { href: "/tax/short-vs-long-term-capital-gains", title: "Short vs Long Term Gains", description: "Capital gains tax types explained" },
  { href: "/tax/mutual-funds-taxation", title: "Mutual Funds Taxation", description: "How mutual fund returns are taxed" },
  { href: "/tax/how-to-save-tax-legally", title: "Legal Tax Saving", description: "Legal ways to reduce tax burden" },
];

const investingLinks = [
  { href: "/investing", title: "Personal Finance Basics", description: "Start your financial literacy journey" },
  { href: "/investing/what-is-sip", title: "What is SIP", description: "Understanding Systematic Investment Plans" },
  { href: "/investing/sip-vs-lumpsum", title: "SIP vs Lump Sum", description: "Comparing investment approaches" },
  { href: "/investing/emergency-fund", title: "Emergency Fund", description: "Building your financial safety net" },
  { href: "/investing/how-much-to-save", title: "Savings Guidelines", description: "How much should you save" },
  { href: "/investing/retirement-planning", title: "Retirement Planning", description: "Planning for retirement" },
  { href: "/investing/start-investing-small", title: "Start Small", description: "Begin investing with limited funds" },
  { href: "/investing/common-mistakes", title: "Common Mistakes", description: "Investment mistakes to avoid" },
];

const toolsLinks = [
  { href: "/tools/term-coverage-calculator", title: "Coverage Estimator", description: "Estimate your insurance coverage needs" },
  { href: "/tools/health-coverage-estimator", title: "Health Coverage Estimator", description: "Calculate required health cover" },
  { href: "/tools/sip-return-calculator", title: "SIP Return Calculator", description: "Understand SIP returns calculation" },
  { href: "/tools/emi-calculator", title: "EMI Calculator", description: "Learn how EMI is calculated" },
  { href: "/tools/tax-saving-planner", title: "Tax Saving Planner", description: "Plan your tax-saving investments" },
  { href: "/tools/financial-health-check", title: "Financial Health Check", description: "Assess your financial wellness" },
  { href: "/tax/income-tax-calculator", title: "Income Tax Calculator", description: "Calculate your tax liability" },
  { href: "/investing/retirement-calculator", title: "Retirement Calculator", description: "Calculate retirement corpus needed" },
];

interface NavItemProps {
  title: string;
  icon: React.ElementType;
  links: { href: string; title: string; description: string }[];
  colorClass: string;
}

function NavItem({ title, icon: Icon, links, colorClass }: NavItemProps) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className={`bg-transparent hover:bg-transparent ${colorClass} font-medium`}>
        <Icon className="h-4 w-4 mr-2" />
        {title}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[400px] gap-1 p-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
          {links.map((link) => (
            <li key={link.href}>
              <NavigationMenuLink asChild>
                <Link
                  href={link.href}
                  className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <div className="text-sm font-medium leading-none">{link.title}</div>
                  <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    {link.description}
                  </p>
                </Link>
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

interface MobileNavSectionProps {
  title: string;
  links: { href: string; title: string; description: string }[];
  icon: React.ElementType;
  color: string;
}

function MobileNavSection({ title, links, icon: Icon, color }: MobileNavSectionProps) {
  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-2 font-semibold ${color}`}>
        <Icon className="h-5 w-5" />
        {title}
      </div>
      <div className="pl-7 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#1e40af] to-[#059669]">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <span className="hidden font-bold text-xl md:inline-block">
            <span className="text-[#1e40af]">Finance</span>
            <span className="text-[#059669]">Tax</span>
            <span className="text-[#ea580c]">Guru</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex">
          <NavigationMenu>
            <NavigationMenuList>
              <NavItem 
                title="Insurance Education" 
                icon={Shield} 
                links={insuranceEducationLinks}
                colorClass="text-[#1e40af]"
              />
              <NavItem 
                title="Tax Education" 
                icon={Receipt} 
                links={taxLinks}
                colorClass="text-[#059669]"
              />
              <NavItem 
                title="Personal Finance" 
                icon={TrendingUp} 
                links={investingLinks}
                colorClass="text-[#7c3aed]"
              />
              <NavItem 
                title="Calculators" 
                icon={Calculator} 
                links={toolsLinks}
                colorClass="text-[#ea580c]"
              />
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden md:flex">
            <Link href="/guides">
              <BookOpen className="h-4 w-4 mr-2" />
              All Guides
            </Link>
          </Button>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] overflow-y-auto">
              <nav className="flex flex-col gap-4 mt-8">
                <MobileNavSection title="Insurance Education" links={insuranceEducationLinks} icon={Shield} color="text-[#1e40af]" />
                <MobileNavSection title="Tax Education" links={taxLinks} icon={Receipt} color="text-[#059669]" />
                <MobileNavSection title="Personal Finance" links={investingLinks} icon={TrendingUp} color="text-[#7c3aed]" />
                <MobileNavSection title="Calculators" links={toolsLinks} icon={Calculator} color="text-[#ea580c]" />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
