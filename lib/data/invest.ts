import type { ServiceCostItem, ServiceDetailItem } from "@/components/ui/service-card";

export const MUTUAL_FUND_DATA: {
  title: string;
  highlights: ServiceDetailItem[];
  documents: ServiceDetailItem[];
  process: ServiceDetailItem[];
  costs: ServiceCostItem[];
  whatsAppPrompt: string;
} = {
  title: "Mutual Fund Portfolios",
  highlights: [
    { title: "Start Small", desc: "From ₹500/mo, scale or pause anytime" },
    { title: "Expert Choice", desc: "Top funds matched to your goals" },
    { title: "Monitored", desc: "Routine check-ins to stay on target" },
    { title: "Zero Lock-in", desc: "Direct bank withdrawals in 2–3 days" },
  ],
  documents: [
    { title: "PAN Card", desc: "Standard tax ID for investor account" },
    { title: "Aadhaar Card", desc: "Mobile-linked for instant OTP" },
    { title: "Bank Details", desc: "Passbook or cheque copy for auto-SIP" },
    { title: "Nominee ID", desc: "Aadhaar or PAN of chosen nominee" },
  ],
  process: [
    { title: "Goal Call", desc: "Quick chat to map goals and timeline" },
    { title: "5-Min KYC", desc: "Paperless digital ID check on phone" },
    { title: "Start SIP", desc: "Fund selection & automated monthly save" },
    { title: "Check-ins", desc: "Ongoing review and performance tracking" },
  ],
  costs: [
    { label: "Advisory Fee", value: "₹0 (100% Free)" },
    { label: "Fund Management", value: "Built into NAV (no extra bill)" },
    { label: "Long-Term Gains (> 1 yr)", value: "12.5% on profits over ₹1.25L/yr" },
    { label: "Short-Term Gains (< 1 yr)", value: "Flat 20% on profits" },
  ],
  whatsAppPrompt: "I'd like guidance on starting a disciplined SIP or reviewing my mutual fund portfolio.",
};
