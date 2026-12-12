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
    { title: "Start Small", desc: "From ₹500/mo. Increase, pause, or stop anytime" },
    { title: "Goal-Matched", desc: "Funds picked for your timeline and risk comfort" },
    { title: "Regular Reviews", desc: "Check-ins to keep your portfolio on track" },
    { title: "Easy Liquidity", desc: "Withdraw to your bank in 2–3 business days" },
  ],
  documents: [
    { title: "PAN Card", desc: "Required for your investor folio" },
    { title: "Aadhaar Card", desc: "Mobile-linked for quick OTP check" },
    { title: "Bank Details", desc: "Passbook or cancelled cheque for auto-SIP" },
    { title: "Nominee ID", desc: "Aadhaar or PAN of your nominee" },
  ],
  process: [
    { title: "Goal Call", desc: "Short call to map goals and timelines" },
    { title: "5-Min KYC", desc: "Paperless verification on your phone" },
    { title: "Start SIP", desc: "Choose funds and set auto-debit" },
    { title: "Rebalancing", desc: "Adjust funds as your goals or income shift" },
  ],
  costs: [
    { label: "Advisory Fee", value: "₹0 (No separate fee)" },
    { label: "Fund Management", value: "Included in NAV (no extra bill)" },
    { label: "Long-Term Gains (> 1 yr)", value: "12.5% above ₹1.25L/yr" },
    { label: "Short-Term Gains (< 1 yr)", value: "Flat 20% on gains" },
  ],
  whatsAppPrompt: "I'd like to start a SIP or review my mutual fund portfolio.",
};
