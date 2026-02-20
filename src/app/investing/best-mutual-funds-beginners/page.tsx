import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Calculator, ArrowRight, CheckCircle, AlertTriangle, BookOpen, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Understanding Mutual Funds for Beginners | Educational Guide",
  description: "Learn about different types of mutual funds for beginners in India. Understand fund categories, risk levels, and how to start investing.",
  keywords: ["mutual funds education", "mutual funds for beginners", "types of mutual funds India", "SIP basics"],
};

const fundTypes = [
  {
    category: "Large Cap Funds",
    description: "Invest in India's top 100 companies by market capitalization. These funds offer stability as they invest in established, well-run businesses with proven track records.",
    riskLevel: "Moderate",
    suitableFor: "Conservative investors seeking stable returns",
    keyPoints: [
      "Lower volatility compared to mid/small cap funds",
      "Suitable for long-term wealth creation",
      "Better liquidity due to large-cap holdings",
      "Ideal core holding in portfolio",
    ],
  },
  {
    category: "Index Funds",
    description: "Passively managed funds that track market indices like Nifty 50 or Sensex. They aim to replicate index performance with minimal management fees.",
    riskLevel: "Moderate",
    suitableFor: "Beginners wanting market-average returns at low cost",
    keyPoints: [
      "Very low expense ratio (typically 0.1-0.5%)",
      "No fund manager bias or selection risk",
      "Transparent portfolio composition",
      "Great starting point for new investors",
    ],
  },
  {
    category: "Balanced/Hybrid Funds",
    description: "Invest in both equity and debt instruments, providing a balance of growth and stability. Typically 60-70% equity and 30-40% debt allocation.",
    riskLevel: "Low to Moderate",
    suitableFor: "Investors wanting equity exposure with some stability",
    keyPoints: [
      "Automatic rebalancing between equity and debt",
      "Lower volatility than pure equity funds",
      "Suitable for medium-term goals (3-5 years)",
      "Good for first-time equity investors",
    ],
  },
  {
    category: "ELSS (Tax Saving Funds)",
    description: "Equity-linked savings schemes that offer tax deduction under Section 80C. Have a mandatory 3-year lock-in period which promotes long-term investing.",
    riskLevel: "High",
    suitableFor: "Investors looking for tax benefits with growth potential",
    keyPoints: [
      "Tax deduction up to ₹1.5 lakh under Section 80C",
      "3-year lock-in (shortest among 80C options)",
      "Pure equity exposure with growth potential",
      "ELSS returns are tax-free after lock-in",
    ],
  },
  {
    category: "Debt Funds",
    description: "Invest in fixed-income securities like government bonds, corporate bonds, and money market instruments. Provide stable returns with lower risk.",
    riskLevel: "Low",
    suitableFor: "Conservative investors or short-term goals",
    keyPoints: [
      "Lower volatility than equity funds",
      "Suitable for goals within 1-3 years",
      "Tax-efficient for investors in higher tax brackets",
      "Different types for different durations",
    ],
  },
];

const beginnerTips = [
  {
    title: "Start with SIP",
    description: "Systematic Investment Plan allows you to invest a fixed amount regularly. This helps average out market volatility and builds investing discipline.",
    icon: TrendingUp,
  },
  {
    title: "Diversify Your Portfolio",
    description: "Don't put all money in one fund type. Spread across equity, debt, and different market caps to reduce risk.",
    icon: CheckCircle,
  },
  {
    title: "Match Investment Horizon",
    description: "Choose fund types based on your goal timeline. Equity for long-term (5+ years), debt for short-term goals.",
    icon: Info,
  },
  {
    title: "Understand Risk Tolerance",
    description: "Assess how much market fluctuation you can handle. Don't chase high returns if you can't handle volatility.",
    icon: AlertTriangle,
  },
];

const riskMatrix = [
  { type: "Debt Funds", risk: "Low", timeHorizon: "1-3 years", potentialReturns: "6-8% (historical)" },
  { type: "Hybrid Funds", risk: "Low-Moderate", timeHorizon: "3-5 years", potentialReturns: "8-10% (historical)" },
  { type: "Large Cap Funds", risk: "Moderate", timeHorizon: "5+ years", potentialReturns: "10-12% (historical)" },
  { type: "Index Funds", risk: "Moderate", timeHorizon: "5+ years", potentialReturns: "Market returns" },
  { type: "Mid Cap Funds", risk: "Moderate-High", timeHorizon: "7+ years", potentialReturns: "12-14% (historical)" },
  { type: "Small Cap Funds", risk: "High", timeHorizon: "7-10+ years", potentialReturns: "14%+ (historical)" },
];

export default function UnderstandingMutualFundsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero */}
      <div className="hero-gradient text-white py-12">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/20 text-white border-0 mb-4">
              <BookOpen className="h-3 w-3 mr-1" />
              Educational Guide
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Understanding Mutual Funds for Beginners
            </h1>
            <p className="text-lg text-blue-100">
              Learn about different types of mutual funds, their risk levels, and how to choose 
              funds suitable for your investment goals.
            </p>
          </div>
        </div>
      </div>

      {/* Educational Notice */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="container px-4 md:px-6 py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <strong>Educational Content:</strong> This guide explains mutual fund concepts for educational purposes. 
              We do not recommend specific funds or provide investment advice. Past performance is not indicative of future results. 
              Consult a SEBI-registered investment advisor before investing.
            </div>
          </div>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Introduction */}
        <Card className="mb-8 border-l-4 border-l-[#7c3aed]">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-3">What are Mutual Funds?</h2>
            <p className="text-muted-foreground">
              A mutual fund is an investment vehicle that pools money from multiple investors and invests it 
              in a diversified portfolio of stocks, bonds, or other securities. Each investor owns units 
              representing a portion of the fund's holdings. Mutual funds are managed by professional fund 
              managers who make investment decisions based on the fund's objectives. For beginners, mutual 
              funds offer an easy way to start investing with professional management and diversification.
            </p>
          </CardContent>
        </Card>

        {/* Fund Types */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Types of Mutual Funds for Beginners</h2>
          <div className="space-y-6">
            {fundTypes.map((fund, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg">{fund.category}</CardTitle>
                      <CardDescription className="mt-1">{fund.description}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline">Risk: {fund.riskLevel}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium mb-2">Suitable For:</p>
                      <p className="text-sm text-muted-foreground">{fund.suitableFor}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Key Points:</p>
                      <ul className="space-y-1">
                        {fund.keyPoints.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-[#059669] flex-shrink-0 mt-0.5" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Risk Matrix */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Risk-Return Matrix</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Fund Type</th>
                      <th className="text-left p-3">Risk Level</th>
                      <th className="text-left p-3">Suggested Time Horizon</th>
                      <th className="text-left p-3">Historical Returns Range*</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riskMatrix.map((row, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-3 font-medium">{row.type}</td>
                        <td className="p-3">
                          <Badge variant="outline" className={
                            row.risk === "Low" ? "border-green-500 text-green-600" :
                            row.risk.includes("Moderate") ? "border-yellow-500 text-yellow-600" :
                            "border-red-500 text-red-600"
                          }>
                            {row.risk}
                          </Badge>
                        </td>
                        <td className="p-3">{row.timeHorizon}</td>
                        <td className="p-3 text-muted-foreground">{row.potentialReturns}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                *Historical returns are for illustration only. Past performance does not guarantee future results. 
                Actual returns vary based on market conditions and fund management.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Beginner Tips */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Tips for Beginner Investors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beginnerTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <Icon className="h-8 w-8 text-[#7c3aed] mb-4" />
                    <h3 className="font-semibold mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground">{tip.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Key Points to Remember */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Key Points to Remember</h2>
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
                    "Start early to benefit from compounding",
                    "Invest regularly through SIP",
                    "Diversify across fund categories",
                    "Match investments to your goals and timeline",
                    "Review portfolio periodically (annually)",
                    "Read the scheme information document",
                    "Understand all applicable fees and charges",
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
                    "Don't chase past performance alone",
                    "Don't invest without understanding risk",
                    "Don't stop SIP during market downturns",
                    "Don't put all money in one fund",
                    "Don't invest for very short periods in equity",
                    "Don't ignore expense ratios and exit loads",
                    "Don't make emotional investment decisions",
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

        {/* Educational Tools */}
        <Card className="bg-gradient-to-r from-[#7c3aed] to-[#1e40af] text-white">
          <CardContent className="pt-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">Educational Tools</h3>
              <p className="text-purple-100">Use our calculators to understand investment returns</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-white text-[#7c3aed] hover:bg-purple-50">
                <Link href="/tools/sip-return-calculator">
                  <Calculator className="mr-2 h-4 w-4" />
                  SIP Calculator
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/investing/what-is-sip">
                  Learn About SIP
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Official Resources */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Verify mutual fund information from official sources:
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href="https://www.amfiindia.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-[#1e40af] hover:underline"
            >
              AMFI India
            </a>
            <a 
              href="https://www.sebi.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-[#1e40af] hover:underline"
            >
              SEBI
            </a>
            <a 
              href="https://www.mfcentral.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-[#1e40af] hover:underline"
            >
              MF Central
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
