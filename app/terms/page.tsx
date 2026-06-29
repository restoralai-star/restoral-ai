import LegalPage from "@/components/LegalPage";
import { BRAND } from "@/lib/data";

export const metadata = { title: "Terms & Conditions — RestoralAI" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="January 2026"
      sections={[
        {
          heading: "1. Acceptance of Terms",
          body: [
            `By accessing or using ${BRAND.name}, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.`,
          ],
        },
        {
          heading: "2. Use of Services",
          body: [
            "You may use our AI tools only for lawful purposes and in accordance with these terms. You are responsible for all content you generate and for maintaining the confidentiality of your account credentials.",
          ],
        },
        {
          heading: "3. Subscriptions & Billing",
          body: [
            "Paid plans are billed in advance on a recurring basis according to the billing cycle you select. You can upgrade, downgrade, or cancel your subscription at any time with no lock-in.",
          ],
        },
        {
          heading: "4. Intellectual Property",
          body: [
            `Content you generate using ${BRAND.name} belongs to you. The platform, software, and underlying technology remain the property of ${BRAND.legal}.`,
          ],
        },
        {
          heading: "5. Limitation of Liability",
          body: [
            "Our services are provided on an as-is basis. To the fullest extent permitted by law, we are not liable for any indirect or consequential damages arising from your use of the platform.",
          ],
        },
        {
          heading: "6. Contact",
          body: [`For questions about these terms, contact ${BRAND.email}.`],
        },
      ]}
    />
  );
}
