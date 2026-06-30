import {
  PenLine,
  Image as ImageIcon,
  Clapperboard,
  Bot,
  Target,
  Mail,
  Zap,
  FileText,
  Share2,
  Sparkles,
  Briefcase,
  Rocket,
  Building2,
  type LucideIcon,
} from "lucide-react";

export const BRAND = {
  name: "RestoralAI",
  legal: "RestoralAI Technologies Pvt Ltd",
  year: 2026,
  email: "restoralai@gmail.com",
  phone: "+91 87965 63370",
  address:
    "Plot No 90, Cabin No. 2, Mehrauli Road, Sector 14, Gurugram 122001, Haryana, India",
};

export const NAV_LINKS = [
  { label: "Products", href: "#tools" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#audience" },
  { label: "Contact", href: "#contact" },
];

export const HERO_TRUST = [
  "No credit card required",
  "Cancel anytime",
  "30+ AI tools included",
  "Trusted by 1000+ businesses",
];

export const DASHBOARD_STATS = [
  { label: "Content Generated", value: "24.8K", delta: "+12% this month" },
  { label: "Leads Found", value: "1,240", delta: "+34% this month" },
  { label: "Revenue Impact", value: "₹4.2L", delta: "+89% this month" },
];

export const DASHBOARD_ACTIVITY = [
  { icon: "📝", label: "Blog generated", time: "3m ago" },
  { icon: "🎨", label: "Image created", time: "5m ago" },
  { icon: "🎯", label: "Lead captured", time: "8m ago" },
];

export const DASHBOARD_CREDITS = [
  { label: "Content", value: 72 },
  { label: "Images", value: 45 },
  { label: "Video", value: 28 },
];

export interface Tool {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const TOOLS: Tool[] = [
  {
    icon: PenLine,
    title: "AI Content Generator",
    desc: "Create blogs, captions, ads, and marketing copy in seconds. Trained on top-performing content across industries.",
  },
  {
    icon: ImageIcon,
    title: "AI Image Generator",
    desc: "Generate stunning visuals, product mockups, and social media graphics using state-of-the-art diffusion models.",
  },
  {
    icon: Clapperboard,
    title: "AI Video Generator",
    desc: "Transform scripts and images into professional videos with AI-driven editing, voiceovers, and transitions.",
  },
  {
    icon: Bot,
    title: "AI Chatbot Builder",
    desc: "Build and deploy custom AI chatbots on your website or app without writing a single line of code.",
  },
  {
    icon: Target,
    title: "AI Lead Generation",
    desc: "Find, qualify, and reach your ideal customers automatically. AI identifies high-intent prospects and drafts outreach.",
  },
  {
    icon: Mail,
    title: "AI Email Marketing",
    desc: "Personalized email campaigns that write themselves. Segment, send, and optimize with AI-driven insights.",
  },
  {
    icon: Zap,
    title: "Automation Dashboard",
    desc: "Connect your entire workflow. Trigger AI actions based on events, schedule tasks, and monitor performance.",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    desc: "AI-crafted professional resumes and cover letters tailored for the job description you're targeting.",
  },
  {
    icon: Share2,
    title: "Social Media Tools",
    desc: "Schedule posts, generate captions, and analyze engagement across all major platforms from one dashboard.",
  },
];

export interface Audience {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const AUDIENCES: Audience[] = [
  {
    icon: Sparkles,
    title: "Creators",
    desc: "Generate content, images, and videos at scale. Stay consistent, grow faster, and monetize your creativity.",
  },
  {
    icon: Briefcase,
    title: "Freelancers",
    desc: "Deliver more to clients faster. Build a premium reputation with AI-powered work that looks handcrafted.",
  },
  {
    icon: Rocket,
    title: "Startups",
    desc: "Move at startup speed without a big team. Marketing, sales, and support — all automated with AI.",
  },
  {
    icon: Building2,
    title: "Agencies",
    desc: "Scale client deliverables without scaling headcount. White-label AI that makes you look like a genius.",
  },
];

export const STEPS = [
  {
    num: "01",
    title: "Choose a Plan",
    desc: "Pick the plan that fits your needs. Start as low as ₹100. Upgrade or downgrade anytime with no lock-in.",
  },
  {
    num: "02",
    title: "Access AI Tools",
    desc: "Log into your dashboard and get instant access to the full suite of AI tools for your plan tier.",
  },
  {
    num: "03",
    title: "Automate & Grow",
    desc: "Connect your workflows, set automations, and watch your business grow while AI handles the heavy lifting.",
  },
];

export interface BillingPeriod {
  label: string;
  months: number;
  discount: number; // fraction off the monthly rate, e.g. 0.17 = 17%
  note: string | null;
}

export const BILLING_TABS: BillingPeriod[] = [
  { label: "Monthly", months: 1, discount: 0, note: null },
  { label: "Quarterly", months: 3, discount: 0.17, note: "Save 17%" },
  { label: "6 Months", months: 6, discount: 0.26, note: "Save 26%" },
  { label: "Yearly", months: 12, discount: 0.35, note: "Save 35%" },
];

export interface Plan {
  name: string;
  tagline: string;
  monthly: number; // base price per month in ₹
  cta: string;
  featured: boolean;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    name: "Basic",
    tagline: "Perfect to get started",
    monthly: 100,
    cta: "Start for ₹100",
    featured: false,
    features: [
      "500 AI credits / month",
      "AI Content Generator",
      "AI Image Generator (basic)",
      "Resume Builder",
      "3 projects",
      "Email support",
    ],
  },
  {
    name: "Pro",
    tagline: "For serious creators & teams",
    monthly: 1000,
    cta: "Get Pro",
    featured: true,
    features: [
      "Everything in Basic",
      "5,000 AI credits / month",
      "AI Video Generator",
      "AI Chatbot Builder",
      "Social Media Tools",
      "AI Email Marketing",
      "Priority email support",
      "Unlimited projects",
    ],
  },
  {
    name: "Business",
    tagline: "Full AI OS for your company",
    monthly: 10000,
    cta: "Go Business",
    featured: false,
    features: [
      "Everything in Pro",
      "Unlimited AI credits",
      "AI Lead Generation System",
      "AI Sales Chatbot",
      "Automation Dashboard",
      "Custom AI Agents",
      "Dedicated account manager",
      "Priority 24/7 support",
      "White-label options",
    ],
  },
];

/** Format a number as Indian-rupee currency, e.g. 1000 -> "₹1,000". */
export function formatINR(amount: number): string {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

/** Resolve the effective per-month rate and full amount billed for a plan + billing period. */
export function priceFor(plan: Plan, period: BillingPeriod) {
  const perMonth = Math.round(plan.monthly * (1 - period.discount));
  const total = perMonth * period.months;
  return { perMonth, total };
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  tier: string;
  /** Optional photo (e.g. a real table-side QR setup we built for the client). */
  image?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "RestoralAI cut our content production time by 80%. What used to take a team of 5 writers now happens in minutes. Our clients are blown away by the quality.",
    name: "Priya Sharma",
    role: "Founder, ContentFlow Agency",
    tier: "Business",
  },
  {
    quote:
      "The AI Image Generator alone is worth the price. I've replaced 3 separate subscriptions with just RestoralAI. My output is 10x what it used to be.",
    name: "Arjun Mehta",
    role: "Freelance Designer & Creator",
    tier: "Pro",
  },
  {
    quote:
      "We launched our entire email marketing campaign using RestoralAI in one afternoon. The AI understood our brand voice perfectly. Incredible tool.",
    name: "Sneha Reddy",
    role: "Marketing Lead, TechStart India",
    tier: "Business",
  },
  {
    quote:
      "Started with the Basic plan at ₹100 just to try it out. Upgraded to Pro within a week. The chatbot builder alone helped me convert 40% more leads.",
    name: "Rohan Kapoor",
    role: "Solo Startup Founder",
    tier: "Pro",
  },
  {
    quote:
      "RestoralAI ne hamare har table par QR laga diya — customer baithte hi scan karke har dish ki photo ke saath menu dekhte hain aur wahin se order kar dete hain. Waiter ka chakkar khatam, order bilkul sahi aate hain, aur printing cost zero.",
    name: "Shree Ram Dhaba",
    role: "Family Dhaba",
    tier: "Table QR Ordering",
    image: "/images/reviews/table-qr-1.jpg",
  },
  {
    quote:
      "RestoralAI built our table-side QR ordering system from scratch. Guests scan the QR at their table, browse every dish with real photos, and place orders directly — no waiting for a waiter. Sales of our top dishes went up once customers could actually see the food.",
    name: "HR 26 Dhaba",
    role: "Highway Dhaba",
    tier: "Table QR Ordering",
    image: "/images/reviews/table-qr-2.jpg",
  },
  {
    quote:
      "We worked with the RestoralAI team to set up QR codes on every table for contactless food ordering. The food images make the menu look premium, orders flow straight to the kitchen, and we can update dishes or prices anytime. Service and support were top-notch.",
    name: "Moti Mahal Delux",
    role: "Restaurant",
    tier: "Table QR Ordering",
    image: "/images/reviews/table-qr-3.jpg",
  },
];

export const FOOTER_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
];
