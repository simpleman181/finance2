import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FinanceTaxGuru",
  description: "FinanceTaxGuru Privacy Policy - Learn how we handle your data. As an educational platform, we collect minimal information and are committed to protecting your privacy.",
  keywords: ["privacy policy", "data protection", "GDPR", "Indian data protection", "FinanceTaxGuru privacy"],
  alternates: {
    canonical: "https://financetaxguru.com/privacy-policy",
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
