import LegalPage from "@/components/LegalPage";
import { BRAND } from "@/lib/data";

export const metadata = { title: "Refund Policy — RestoralAI" };

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      updated="January 2026"
      sections={[
        {
          heading: "1. Overview",
          body: [
            `At ${BRAND.name}, we want you to be satisfied with our services. This policy explains when and how you can request a refund.`,
          ],
        },
        {
          heading: "2. Eligibility",
          body: [
            "Refund requests must be made within 7 days of your initial purchase. Refunds apply to first-time subscriptions only and are not available for renewals or AI credits already consumed.",
          ],
        },
        {
          heading: "3. How to Request a Refund",
          body: [
            `To request a refund, email ${BRAND.email} with your account details and reason for the request. We aim to process eligible refunds within 5–7 business days.`,
          ],
        },
        {
          heading: "4. Non-Refundable Items",
          body: [
            "AI credits that have been used, custom enterprise engagements, and add-on services are non-refundable once delivered.",
          ],
        },
        {
          heading: "5. Cancellations",
          body: [
            "You can cancel your subscription anytime from your dashboard. Cancellation stops future billing but does not automatically trigger a refund for the current period.",
          ],
        },
      ]}
    />
  );
}
