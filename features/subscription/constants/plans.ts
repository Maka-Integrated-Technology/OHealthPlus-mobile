// Subscription plans. NOTE: no subscription API exists yet — mock data that
// mirrors the Figma plan frames (monthly / quarterly / annual).
export type BillingCycle = "monthly" | "quarterly" | "annual";
export type PlanId = "student" | "family" | "pro";

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  badge?: string;
  features: string[];
  /** Price in kobo-free naira per billing cycle. */
  prices: Record<BillingCycle, number>;
}

export const cycleLabels: Record<BillingCycle, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  annual: "Annual",
};

export const cycleSuffix: Record<BillingCycle, string> = {
  monthly: "month",
  quarterly: "quarter",
  annual: "year",
};

export const cycleSavings: Record<BillingCycle, string | null> = {
  monthly: null,
  quarterly: "Save 10% with quarterly billing",
  annual: "Save 20% with yearly billing",
};

export const plans: Plan[] = [
  {
    id: "student",
    name: "Student Plan",
    tagline: "Perfect for students on a budget",
    features: [
      "2 free consultations per month",
      "10% medication discount",
      "5% lab discount",
      "Basic health tracking",
    ],
    prices: { monthly: 5000, quarterly: 14000, annual: 48000 },
  },
  {
    id: "family",
    name: "Family Plan",
    tagline: "Comprehensive care for the whole family",
    badge: "Popular",
    features: [
      "5 free consultations per month",
      "25% medication discount",
      "15% lab discount",
      "Priotiry booking",
    ],
    prices: { monthly: 20000, quarterly: 55000, annual: 192000 },
  },
  {
    id: "pro",
    name: "Pro Plan",
    tagline: "For those with recurring medication needs",
    badge: "Best Value",
    features: [
      "Unlimited consultations",
      "40% medication discount",
      "25% lab discount",
      "Priority support 24/7",
      "Dedicated health advisor",
    ],
    prices: { monthly: 35000, quarterly: 95000, annual: 336000 },
  },
];

/** Figma writes prices as "N5k", "N48k", "N192k", "N336k". */
export const shortPrice = (n: number) => `N${n / 1000}k`;
export const longPrice = (n: number) =>
  `N${n.toLocaleString("en-NG")}.00`;
