import type { ElementType } from "react";
import { Bike, Car, Heart, ShieldCheck } from "lucide-react";
import type { ServiceCostItem } from "@/components/ui/service-card";

export type InsuranceCategory = "health-life" | "vehicle";

export interface InsurancePolicy {
  id: string;
  category: InsuranceCategory;
  title: string;
  highlights: string[];
  documents: string[];
  process: string[];
  costs: ServiceCostItem[];
  icon: ElementType;
  whatsAppPrompt: string;
}

export const INSURANCE_CATEGORIES: { id: InsuranceCategory; label: string }[] = [
  { id: "health-life", label: "Health & Life" },
  { id: "vehicle", label: "Motor Insurance" },
];

export const INSURANCE_POLICIES: InsurancePolicy[] = [
  {
    id: "health-insurance",
    category: "health-life",
    title: "Health Insurance",
    highlights: [
      "Cashless Billing: Zero cash upfront at network hospitals",
      "Full Cover: Room rent, ICU, doctor visits & medicines",
      "No-Claim Bonus: Cover grows every claim-free year",
      "Claim Support: Direct help during hospital admission",
    ],
    documents: [
      "Aadhaar & PAN: For each insured family member",
      "Age Proof: Birth certificate or school ID",
      "Medical Records: Only if you have existing conditions",
      "Old Policy: Only if porting or renewing",
    ],
    process: [
      "Quick Call: Share ages, health history & budget",
      "Compare: Review Star Health, Care & similar plans",
      "Pay Direct: Pay on the insurer portal",
      "Instant Cover: Policy card issued immediately",
    ],
    costs: [
      { label: "Individual Plan", value: "₹5,000 – ₹18,000 / yr (approx.)" },
      { label: "Family Floater", value: "₹14,000 – ₹38,000 / yr (approx.)" },
    ],
    icon: Heart,
    whatsAppPrompt: "I'd like to compare family health insurance plans.",
  },
  {
    id: "life-insurance",
    category: "health-life",
    title: "Life Insurance",
    highlights: [
      "Family Security: Guaranteed payout for your loved ones",
      "Govt Backing: Sovereign guarantee backed by LIC",
      "Goal Savings: Build funds for child milestones or retirement",
      "Tax Benefits: Eligible deductions and tax-free maturity per IT rules",
    ],
    documents: [
      "Aadhaar & PAN: Applicant identity proof",
      "Income Proof: Salary slip, bank statement, or ITR",
      "Nominee Details: Nominee ID and bank details",
      "Medical Check: Arranged free of cost if needed",
    ],
    process: [
      "Needs Check: Work out the cover your family needs",
      "Pick Plan: Pure term cover or guaranteed savings",
      "Quick Filing: Proposal submitted with official receipt",
      "Lifetime Help: Ongoing support for nominees, updates & claims",
    ],
    costs: [
      { label: "Family Cover (₹50L – ₹1 Cr)", value: "From ₹600 – ₹1,800 / mo" },
      { label: "Guaranteed Savings", value: "Tailored to monthly savings goal" },
    ],
    icon: ShieldCheck,
    whatsAppPrompt: "I'd like advice on LIC term or savings plans.",
  },
  {
    id: "two-wheeler-insurance",
    category: "vehicle",
    title: "Two-Wheeler Insurance",
    highlights: [
      "Instant PDF: Sent on WhatsApp in minutes",
      "Accident & Theft: Covers crashes, theft, fire & storms",
      "No Inspection: Renew active policies without a check",
      "Keep NCB: Carry over your no-claim bonus",
    ],
    documents: [
      "Bike RC: Photo of Registration Certificate",
      "Owner ID: Driving licence or Aadhaar",
      "Old Policy: Previous year's policy copy",
    ],
    process: [
      "Send RC: Share bike RC photo and old policy",
      "Compare: Quotes from HDFC, Tata & Bajaj",
      "Pay Direct: Secure link from the insurer",
      "Get Policy: Renewed PDF sent right away",
    ],
    costs: [
      { label: "Third-Party Legal Cover", value: "₹1,200 – ₹2,800 / yr (approx.)" },
      { label: "Full Protection Package", value: "Depends on bike model and age" },
    ],
    icon: Bike,
    whatsAppPrompt: "I need a two-wheeler insurance quote.",
  },
  {
    id: "four-wheeler-(car)-insurance",
    category: "vehicle",
    title: "Four-Wheeler (Car) Insurance",
    highlights: [
      "Cashless Repairs: Direct billing at authorized garages",
      "Zero Dep: Full parts payout without depreciation cuts",
      "24/7 Roadside: Towing, flat tyre & battery jump help",
      "Engine Cover: Protection against monsoon waterlogging",
    ],
    documents: [
      "Car RC: Photo of Registration Certificate",
      "Owner ID: Driving licence or Aadhaar",
      "Old Policy: Previous year's policy copy",
    ],
    process: [
      "Share RC: Send car RC and old policy on WhatsApp",
      "Compare: Quotes with Zero Dep & Roadside Help",
      "Pay Direct: Online payment with no inspection",
      "Drive Safe: Policy issued with cashless garage access",
    ],
    costs: [
      { label: "Hatchback & Sedan", value: "₹6,000 – ₹18,000 / yr (approx.)" },
      { label: "SUV & Luxury Cars", value: "Depends on vehicle IDV" },
    ],
    icon: Car,
    whatsAppPrompt: "I need a car insurance renewal quote.",
  },
];
