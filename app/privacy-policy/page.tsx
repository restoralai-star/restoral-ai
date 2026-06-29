import LegalPage from "@/components/LegalPage";
import { BRAND } from "@/lib/data";

export const metadata = { title: "Privacy Policy — RestoralAI" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="January 2026"
      sections={[
        {
          heading: "1. Information We Collect",
          body: [
            `${BRAND.name} collects information you provide directly, such as your name, email address, and payment details when you create an account or subscribe to a plan. We also collect usage data about how you interact with our AI tools.`,
          ],
        },
        {
          heading: "2. How We Use Your Information",
          body: [
            "We use your information to provide and improve our services, process payments, send important updates, and personalize your experience. We never sell your personal data to third parties.",
          ],
        },
        {
          heading: "3. Data Security",
          body: [
            "We implement industry-standard security measures, including encryption in transit and at rest, to protect your information from unauthorized access, disclosure, or misuse.",
          ],
        },
        {
          heading: "4. Your Rights",
          body: [
            "You have the right to access, correct, or delete your personal information at any time. To exercise these rights, contact us at " +
              BRAND.email +
              ".",
          ],
        },
        {
          heading: "5. Contact Us",
          body: [
            `If you have questions about this Privacy Policy, reach out to ${BRAND.name} at ${BRAND.email}.`,
          ],
        },
      ]}
    />
  );
}
