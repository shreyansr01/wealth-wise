import type { ElementType } from "react";
import { Bike, Car, Heart, ShieldCheck } from "lucide-react";
import type { ServiceCostItem } from "@/components/ui/service-card";

export type InsuranceCategory = "all" | "health-life" | "vehicle";

export interface InsurancePolicy {
  id: string;
  category: Exclude<InsuranceCategory, "all">;
  title: string;
  highlights: string[];
  documents: string[];
  process: string[];
  costs: ServiceCostItem[];
  icon: ElementType;
  whatsAppPrompt: string;
}

export const INSURANCE_CATEGORIES: { id: InsuranceCategory; label: string }[] = [
  { id: "all", label: "All Policies" },
  { id: "health-life", label: "Health & Life" },
  { id: "vehicle", label: "Motor Insurance" },
];

export const INSURANCE_POLICIES: InsurancePolicy[] = [
  {
    id: "health-insurance",
    category: "health-life",
    title: "Health Insurance",
    highlights: [
      "Cashless Billing: Zero cash upfront across network hospitals",
      "Full Cover: Rooms, ICU, doctor visits & medicines",
      "Annual Bonus: Cover increases each claim-free year",
      "Claim Support: Direct assistance during hospital admission",
    ],
    documents: [
      "Aadhaar & PAN: For insured family members",
      "Age Proof: Birth certificate or school card",
      "Medical Records: Only if you have ongoing health issues",
      "Old Policy: If switching or renewing existing plan",
    ],
    process: [
      "Quick Call: Share family size, health history & budget",
      "Compare: Review best plans from Star Health & Care",
      "Direct Pay: Official secure insurer payment portal",
      "Instant Cover: Policy card issued with 24/7 hospital help",
    ],
    costs: [
      { label: "Individual Plan", value: "Typically ₹5,000 – ₹18,000 / yr" },
      { label: "Family Floater", value: "Typically ₹14,000 – ₹38,000 / yr" },
    ],
    icon: Heart,
    whatsAppPrompt: "I'd like help comparing health insurance plans for my family.",
  },
  {
    id: "life-insurance",
    category: "health-life",
    title: "Life Insurance",
    highlights: [
      "Family Security: Guaranteed financial payout for loved ones",
      "Govt Guarantee: 100% sovereign safety backed by LIC",
      "Goal Savings: Grow funds for child future or pension",
      "Tax-Free: Deposits & maturity payouts 100% tax exempt",
    ],
    documents: [
      "Aadhaar & PAN: Identity proof of applicant",
      "Income Proof: Salary slip, bank statement, or ITR",
      "Nominee Details: Nominee ID proof and bank details",
      "Medical: Arranged free of charge if required",
    ],
    process: [
      "Needs Check: Calculate right cover for family expenses",
      "Pick Plan: Pure family cover or guaranteed savings",
      "Simple Form: Quick proposal submission with official receipt",
      "Support: Lifetime help with nominees, updates & claims",
    ],
    costs: [
      { label: "Family Cover (₹50L – ₹1 Cr)", value: "From ₹600 – ₹1,800 / mo" },
      { label: "Guaranteed Savings", value: "Tailored to monthly savings goal" },
    ],
    icon: ShieldCheck,
    whatsAppPrompt: "I'd like guidance on LIC term and savings plans.",
  },
  {
    id: "two-wheeler-insurance",
    category: "vehicle",
    title: "Two-Wheeler Insurance",
    highlights: [
      "Instant Delivery: Official policy PDF on WhatsApp in minutes",
      "Accident & Theft: Covers road crashes, theft, fire & storms",
      "Zero Inspection: Instant renewal without bike check",
      "Keep Discount: Transfer your existing no-claim discount",
    ],
    documents: [
      "Bike RC: Photo of Registration Certificate",
      "Owner ID: Driving licence or Aadhaar card",
      "Old Policy: To transfer your existing discount",
    ],
    process: [
      "Send RC: Share photo of bike RC and old policy",
      "Compare: Instant quotes from HDFC, Tata & Bajaj",
      "Pay Direct: Secure link from the insurer",
      "Get Policy: Download renewed policy PDF instantly",
    ],
    costs: [
      { label: "Third-Party Legal Cover", value: "Approx. ₹1,200 – ₹2,800 / yr" },
      { label: "Full Protection Package", value: "Based on bike model and age" },
    ],
    icon: Bike,
    whatsAppPrompt: "I'd like an instant quote for my two-wheeler insurance renewal.",
  },
  {
    id: "four-wheeler-(car)-insurance",
    category: "vehicle",
    title: "Four-Wheeler (Car) Insurance",
    highlights: [
      "Cashless Repairs: Direct billing at authorized workshops",
      "Zero Dep: Full parts payout with no deduction",
      "24/7 Roadside: Free towing, flat tyre & battery jumps",
      "Monsoon Shield: Engine cover against waterlogging",
    ],
    documents: [
      "Car RC: Photo of Registration Certificate",
      "Owner ID: Driving licence or Aadhaar card",
      "Old Policy: To transfer your existing discount",
    ],
    process: [
      "Share RC: Send car details & old policy on WhatsApp",
      "Compare: Review quotes with Zero Dep & Roadside Help",
      "Pay Online: Direct payment with zero inspection",
      "Drive Safe: Instant policy with cashless garage support",
    ],
    costs: [
      { label: "Hatchback & Sedan", value: "Approx. ₹6,000 – ₹18,000 / yr" },
      { label: "SUV & Luxury Cars", value: "Based on vehicle market value" },
    ],
    icon: Car,
    whatsAppPrompt: "I need a quote and comparison for my car insurance renewal.",
  },
];
