import type { ElementType } from "react";
import {
  BookUser,
  Briefcase,
  Calculator,
  Car,
  Coins,
  FileCheck,
  FileText,
  HeartHandshake,
  ScrollText,
  UserCheck,
} from "lucide-react";
import type { ServiceCostItem } from "@/components/ui/service-card";

export type DocumentCategory = "personal" | "vehicle" | "business";

export interface DocumentService {
  id: string;
  category: DocumentCategory;
  title: string;
  highlights: string[];
  documents: string[];
  process: string[];
  costs: ServiceCostItem[];
  icon: ElementType;
  whatsAppPrompt: string;
}

export const DOCUMENT_CATEGORIES: { id: DocumentCategory; label: string }[] = [
  { id: "personal", label: "Personal IDs" },
  { id: "vehicle", label: "Driving & Vehicle" },
  { id: "business", label: "Business & Tax" },
];

export const DOCUMENT_SERVICES: DocumentService[] = [
  {
    id: "pan-card-services",
    category: "personal",
    title: "PAN Card Services",
    highlights: [
      "Banking & Tax ID: Needed for bank accounts, salary & investments",
      "Digital e-PAN: Official PDF emailed in 24–48 hrs",
      "Home Delivery: Plastic card sent via India Post",
      "Aadhaar Link: Help reactivating locked or inactive cards",
    ],
    documents: [
      "Aadhaar Card: Mobile-linked for OTP check",
      "Address Proof: Electricity bill, passbook, or voter ID",
      "Photographs: 2 passport-size colour photos",
      "Old PAN / FIR: Only for corrections or lost cards",
    ],
    process: [
      "Send Details: Share photo and Aadhaar on WhatsApp",
      "Official Filing: Submitted on the NSDL portal",
      "Digital e-PAN: Emailed as an official PDF",
      "Card by Post: Tracked until physical delivery",
    ],
    costs: [
      { label: "New PAN Application", value: "₹250" },
      { label: "Correction / Duplicate", value: "₹250" },
      { label: "Aadhaar-PAN Linking", value: "₹1,150 (incl. ₹1,000 govt fee)" },
      { label: "Physical Card Delivery", value: "Included" },
    ],
    icon: FileText,
    whatsAppPrompt: "I need help with a PAN card application or correction.",
  },
  {
    id: "aadhaar-card-services",
    category: "personal",
    title: "Aadhaar Card Services",
    highlights: [
      "Everyday ID: Accepted across banks, SIMs & govt schemes",
      "Online Updates: Change address or name without queues",
      "Official PVC Card: Waterproof smart card with QR code",
      "Fast e-Aadhaar: Quick download and colour lamination",
    ],
    documents: [
      "Aadhaar Number: Active mobile number for OTP",
      "Address Proof: Electricity bill, passbook, or rent deed",
      "ID Proof: Voter ID, passport, or PAN (for name/DOB)",
      "Name Change Proof: Marriage certificate or gazette notice",
    ],
    process: [
      "Send Request: Share Aadhaar number and needed update",
      "Portal Update: Filed on the official UIDAI portal",
      "Track Request: Monitored via your URN tracking number",
      "Download & Post: e-Aadhaar sent; PVC card mailed home",
    ],
    costs: [
      { label: "Online Address Update", value: "₹250" },
      { label: "Demographic Correction", value: "₹250" },
      { label: "Official UIDAI PVC Card", value: "₹100" },
      { label: "e-Aadhaar Download & Print", value: "₹50" },
    ],
    icon: UserCheck,
    whatsAppPrompt: "I need help with an Aadhaar update or PVC card.",
  },
  {
    id: "voter-id-card-services",
    category: "personal",
    title: "Voter ID Card Services",
    highlights: [
      "Official ID: Valid proof of identity, address & voting rights",
      "Address Transfer: Smooth shift to your new WB address",
      "Digital e-EPIC: Voter card saved straight to your phone",
      "Easy Corrections: Fix spelling in name, age, or relation",
    ],
    documents: [
      "Aadhaar Card: Photo ID and current address proof",
      "Age Proof: Birth certificate, school admit card, or PAN",
      "Address Proof: Electricity bill or family voter card",
      "Photograph: 1 passport-size colour photo",
    ],
    process: [
      "Online Form: File Form 6 (new) or Form 8 (shift/edit)",
      "Upload Proofs: Attach age and residence documents",
      "Officer Check: Verified by local Booth Level Officer (BLO)",
      "Card Issued: Digital e-EPIC and plastic card released",
    ],
    costs: [
      { label: "New Voter ID (Form 6)", value: "₹200" },
      { label: "Address Transfer (Form 8)", value: "₹200" },
      { label: "Name / Detail Correction", value: "₹200" },
      { label: "Mobile Link & e-EPIC", value: "₹50" },
    ],
    icon: FileCheck,
    whatsAppPrompt: "I need help with a Voter ID application, transfer, or edit.",
  },
  {
    id: "ration-card-services",
    category: "personal",
    title: "Ration Card Services",
    highlights: [
      "Family Proof: Govt-recognized address & grain subsidy ID",
      "Digital e-Ration: WB Khadya Sathi card saved to phone",
      "Add Family: Add newborn children or spouse quickly",
      "Aadhaar e-KYC: Link Aadhaar to prevent deactivation",
    ],
    documents: [
      "Aadhaar Cards: Copies for all family members",
      "Family Head ID: Photo and mobile of the card head",
      "Relation Proof: Birth certificate or marriage deed",
      "Old Ration Card: Needed for transfers or corrections",
    ],
    process: [
      "Collect IDs: Share family Aadhaar copies on WhatsApp",
      "Portal Filing: Submitted on WB Food & Supplies portal",
      "Inspector Check: Follow-up with municipal/block inspector",
      "Get e-Card: Digital card mapped to your ration dealer",
    ],
    costs: [
      { label: "New Family Application", value: "₹300 / person" },
      { label: "Add Family Member", value: "₹200" },
      { label: "Ration Shop Transfer", value: "₹200" },
      { label: "Aadhaar e-KYC Linking", value: "₹50" },
    ],
    icon: FileText,
    whatsAppPrompt: "I need help with Ration Card updates or adding a member.",
  },
  {
    id: "passport-services",
    category: "personal",
    title: "Passport Services",
    highlights: [
      "PSK Slot: Appointment booked at PSK Kolkata or Post Office",
      "Pre-Check: Documents reviewed to avoid counter rejections",
      "Normal & Tatkaal: Standard and urgent travel bookings",
      "Easy Renewal: Simple process for expired or damaged booklets",
    ],
    documents: [
      "Aadhaar Card: Linked with DigiLocker for quick verification",
      "PAN or Voter ID: Secondary government photo ID",
      "Education Proof: Class 10 admit card or degree (Non-ECR)",
      "Old Passport: Original booklet (for renewals)",
    ],
    process: [
      "Form Filing: Error-free submission on Passport Seva",
      "Book Slot: Pay govt fee and lock your preferred PSK date",
      "Checklist: Exact list of originals to carry",
      "Track Dispatch: Followed until police check & post delivery",
    ],
    costs: [
      { label: "Fresh Passport (36 Pages)", value: "₹2,100 (incl. ₹1,500 govt fee)" },
      { label: "Fresh Passport (60 Pages)", value: "₹2,650 (incl. ₹2,000 govt fee)" },
      { label: "Passport Renewal", value: "₹2,200 (incl. govt fee)" },
      { label: "Tatkaal Booking", value: "Custom quote" },
    ],
    icon: BookUser,
    whatsAppPrompt: "I need help with a Passport application or renewal.",
  },
  {
    id: "marriage-registration",
    category: "personal",
    title: "Marriage Registration",
    highlights: [
      "Official Certificate: Needed for spouse visas, joint loans & banking",
      "Govt-Authorized: Registered under Special or Hindu Marriage Act",
      "Advocate Drafting: Complete paperwork and witness affidavits",
      "Flexible Venue: Signing at registrar office or your venue",
    ],
    documents: [
      "Couple IDs: Aadhaar, Voter ID, or Passport of both",
      "Age Proof: Class 10 admit card or birth certificate",
      "Wedding Photos: 4 passport photos each + wedding card",
      "3 Witnesses: Aadhaar cards and photos of 3 adults",
    ],
    process: [
      "Notice Filing: Submit notice to the marriage registrar",
      "Affidavits: Draft paperwork for couple & 3 witnesses",
      "Registrar Signing: Brief appearance to sign the register",
      "Certificate: Collect your govt-stamped certificate",
    ],
    costs: [
      { label: "Hindu Marriage Registration", value: "From ₹3,000" },
      { label: "Special Marriage (30-Day)", value: "From ₹4,500" },
      { label: "Certified Urgent Copy", value: "Custom quote" },
      { label: "Legal Drafting", value: "Included" },
    ],
    icon: HeartHandshake,
    whatsAppPrompt: "I need help with marriage registration.",
  },
  {
    id: "new-driving-licence",
    category: "vehicle",
    title: "New Driving Licence",
    highlights: [
      "2W & 4W Licences: Valid nationwide for bikes (MCWG) and cars (LMV)",
      "Test Prep: Sample questions to help clear the learner test",
      "RTO Track Slot: Smooth booking for your driving test",
      "Smart Card: Official chip licence mailed home",
    ],
    documents: [
      "Aadhaar Card: Paperless KYC for learner licence",
      "Age Proof: Class 10 admit card, birth certificate, or PAN",
      "Blood Group: Lab report or self-declaration",
      "Photographs: 2 passport-size colour photos",
    ],
    process: [
      "Learner Licence: Apply online & pass 10-min test",
      "30-Day Practice: Mandatory wait period with learner slip",
      "RTO Track Test: Book slot and take practical driving test",
      "Post Dispatch: Official licence mailed by speed post",
    ],
    costs: [
      { label: "Two-Wheeler (MCWG)", value: "₹2,500 (all-inclusive)" },
      { label: "Four-Wheeler (LMV)", value: "₹3,000 (all-inclusive)" },
      { label: "Combined 2W + 4W", value: "₹4,800 (all-inclusive)" },
      { label: "RTO Slot & Govt Fees", value: "Included" },
    ],
    icon: Car,
    whatsAppPrompt: "I'd like to apply for a new Driving Licence.",
  },
  {
    id: "licence-renewal-&-corrections",
    category: "vehicle",
    title: "Licence Renewal & Corrections",
    highlights: [
      "Stay Legal: Keep insurance valid and avoid traffic fines",
      "Lost DL Reissue: Duplicate licence with police diary & affidavit",
      "Smart Card Upgrade: Convert old paper licences to chip cards",
      "Fix Details: Update spelling, address, or blood group",
    ],
    documents: [
      "Current Licence: Original card (or police diary if lost)",
      "Aadhaar Card: Updated with your current address",
      "Medical Form 1-A: Doctor certificate (if age > 40)",
      "Photographs: 2 passport-size colour photos",
    ],
    process: [
      "Send DL Photo: Share licence photo and changes on WhatsApp",
      "Parivahan Filing: Submit renewal or edit on Sarathi",
      "Form 1-A Help: Support with doctor fitness check if needed",
      "Post Delivery: Updated smart card mailed to your home",
    ],
    costs: [
      { label: "DL Renewal (within 1 yr)", value: "₹1,800 (+ govt late fee if > 1 yr)" },
      { label: "Lost Licence / Duplicate", value: "₹2,550 (incl. police diary & affidavit)" },
      { label: "Address or Name Change", value: "₹1,800" },
      { label: "Paper to Smart Card", value: "₹2,000" },
    ],
    icon: Car,
    whatsAppPrompt: "I need help renewing or updating my Driving Licence.",
  },
  {
    id: "vehicle-ownership-transfer",
    category: "vehicle",
    title: "Vehicle Ownership Transfer",
    highlights: [
      "Seller Protection: Clears accident & legal liability after sale",
      "Buyer Protection: Ensures clean title and valid insurance",
      "Loan Removal (HPA): Clear bank hypothecation after final EMI",
      "All WB RTOs: Support at Beltala, Kasba, Salt Lake & Barasat",
    ],
    documents: [
      "Original RC: Physical registration smart card",
      "Insurance & PUC: Active motor insurance and PUC slip",
      "Signed Forms: Form 29 and 30 signed by both parties",
      "Bank NOC: Form 35 from lender (if vehicle was financed)",
    ],
    process: [
      "Challan Check: Verify clean title and pending fines",
      "RTO Paperwork: Prepare Form 29, 30 & sale affidavits",
      "RTO Submission: File for inspection and ownership entry",
      "New RC Card: Smart card issued in buyer's name",
    ],
    costs: [
      { label: "Two-Wheeler Transfer", value: "Approx. ₹4,500" },
      { label: "Four-Wheeler Transfer", value: "Varies by vehicle age & RTO" },
      { label: "Bank Loan Removal (HPT)", value: "₹1,800 + govt fees" },
      { label: "Inter-RTO / State NOC", value: "Custom quote" },
    ],
    icon: Car,
    whatsAppPrompt: "I need help with vehicle ownership transfer (RC transfer).",
  },
  {
    id: "income-tax-filing",
    category: "business",
    title: "Income Tax Filing (ITR)",
    highlights: [
      "Loan & Visa Ready: Key income proof for loans, cards & visas",
      "AIS/TIS Checked: Matched with portal records to avoid notices",
      "Full Deductions: Claim eligible savings under 80C & 80D",
      "Expert Review: Checked carefully before final filing",
    ],
    documents: [
      "Aadhaar & PAN: Linked identity proofs",
      "Form 16: Employer salary certificate (if salaried)",
      "Bank Statements: Passbook or PDF for the financial year",
      "Capital Gains: Mutual fund or stock profit statements",
    ],
    process: [
      "Send Details: Share Form 16 and statements on WhatsApp",
      "Computation: Tax summary prepared with eligible deductions",
      "Review & Approve: Confirm figures before submission",
      "Instant ITR-V: Official acknowledgement filed and emailed",
    ],
    costs: [
      { label: "Salaried Individual (ITR-1)", value: "From ₹699" },
      { label: "Capital Gains / Multiple (ITR-2)", value: "From ₹999" },
      { label: "Small Business / Presumptive (ITR-3/4)", value: "From ₹1,699" },
      { label: "TDS Refund & Notice Help", value: "Custom quote" },
    ],
    icon: Calculator,
    whatsAppPrompt: "I'd like help filing my Income Tax Return (ITR).",
  },
  {
    id: "trade-license-services",
    category: "business",
    title: "Trade License Services",
    highlights: [
      "Business Permit: Required to operate any shop, firm, or office",
      "Current Account: Key document for opening a business bank account",
      "On-Time Renewal: Timely annual renewals prevent late fines",
      "All WB Bodies: Filed across KMC, municipalities & panchayats",
    ],
    documents: [
      "Proprietor IDs: Aadhaar and PAN of owner or directors",
      "Premises Proof: Property tax bill or rent deed with NOC",
      "Electricity Bill: Commercial meter bill for the premises",
      "Firm Papers: Partnership deed or company MOA (if any)",
    ],
    process: [
      "Share Details: Send business name & premises tax receipt",
      "Municipal Filing: Submitted on municipal or KMC portal",
      "Pay Govt Fees: Official statutory municipal fee payment",
      "Download License: Certificate of Enlistment (CE) issued",
    ],
    costs: [
      { label: "Panchayat / Municipality", value: "From ₹500 + govt fees" },
      { label: "KMC Corporation License", value: "From ₹1,000 + govt fees" },
      { label: "Annual License Renewal", value: "From ₹400 + govt fees" },
      { label: "Category / Name Amendment", value: "₹800 + govt fees" },
    ],
    icon: Briefcase,
    whatsAppPrompt: "I need help with a Trade License.",
  },
  {
    id: "agreements-&-affidavits",
    category: "business",
    title: "Agreements & Affidavits",
    highlights: [
      "Advocate-Drafted: Clear, balanced clauses drafted by lawyers",
      "Fewer Disputes: Protects landlords, tenants & partners",
      "Notarized Stamp Paper: Executed on govt stamp paper with seal",
      "Same-Day Delivery: Fast drafting and Kolkata doorstep delivery",
    ],
    documents: [
      "Party IDs: Aadhaar and PAN of all signing parties",
      "Property Details: Holding number, address, or tax bill",
      "Agreed Terms: Rent, deposit & notice period",
      "Photographs: 2 passport photos of each party",
    ],
    process: [
      "Send Terms: Share rent, deposit, and names on WhatsApp",
      "Drafting: Advocate prepares the balanced agreement",
      "Review: Check the draft on WhatsApp before printing",
      "Notary Seal: Printed on stamp paper with Notary seal",
    ],
    costs: [
      { label: "Sworn Notarized Affidavit", value: "From ₹350 (incl. stamp & notary)" },
      { label: "Residential Rent Agreement", value: "From ₹1,200 (incl. stamp paper)" },
      { label: "Commercial Lease Deed", value: "From ₹2,500 (custom terms)" },
      { label: "Partnership Deed", value: "From ₹3,500" },
    ],
    icon: ScrollText,
    whatsAppPrompt: "I need an agreement or affidavit drafted.",
  },
  {
    id: "professional-tax-(p.tax)",
    category: "business",
    title: "Professional Tax (P.Tax)",
    highlights: [
      "Mandatory Tax: Required for businesses & self-employed pros",
      "Trade Renewals: Enrolment Certificate (EC) needed for renewals",
      "Staff Deductions: Registration Certificate (RC) for employee P.Tax",
      "Stay Compliant: Avoid late interest and tax penalties",
    ],
    documents: [
      "Business IDs: Trade License and business PAN",
      "Bank Details: Business statement or cancelled cheque",
      "Owner KYC: Aadhaar and PAN of proprietor or partners",
      "Payroll Summary: Staff count or annual turnover figure",
    ],
    process: [
      "Check Slab: Confirm your West Bengal P.Tax slab",
      "Online Filing: Register on WB Commercial Taxes portal",
      "Pay Challan: Statutory tax paid online with receipt",
      "Get Certificate: Official EC or RC certificate downloaded",
    ],
    costs: [
      { label: "WB Monthly P.Tax Liability", value: "₹110 – ₹200 (statutory slab)" },
      { label: "New Enrolment (EC)", value: "₹500 (one-time filing)" },
      { label: "Employer Registration (RC)", value: "₹1,000 (setup & filing)" },
      { label: "Annual P.Tax Return Filing", value: "₹500 per submission" },
    ],
    icon: Coins,
    whatsAppPrompt: "I need help with Professional Tax (P.Tax).",
  },
];
