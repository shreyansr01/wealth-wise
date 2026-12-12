export type FaqLanguage = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface CategoryGuideRow {
  name: LocalizedText;
  purpose: LocalizedText;
  horizon: LocalizedText;
  risk: {
    en: string;
    bn: string;
    level: "very-low" | "low" | "medium" | "high" | "very-high";
  };
  returns: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  hasCategoryTable?: boolean;
}

export interface FaqCategory {
  id: string;
  label: LocalizedText;
  items: FaqItem[];
}

// Sorted by Time Horizon & Risk progression with conversational Bengali phrasing
export const CATEGORY_GUIDE_DATA: CategoryGuideRow[] = [
  {
    name: { en: "Liquid Funds", bn: "লিকুইড ফান্ড" },
    purpose: { en: "Emergency funds & surplus cash", bn: "জরুরি প্রয়োজন ও স্বল্পমেয়াদি সঞ্চয়" },
    horizon: { en: "1 – 90 Days", bn: "১ – ৯০ দিন" },
    risk: { en: "Very Low", bn: "খুব কম", level: "very-low" },
    returns: "5% – 6.5%",
  },
  {
    name: { en: "Debt Funds", bn: "ডেট ফান্ড" },
    purpose: { en: "Alternative to bank fixed deposits", bn: "ব্যাংক ফিক্সড ডিপোজিটের বিকল্প" },
    horizon: { en: "1 – 3 Years", bn: "১ – ৩ বছর" },
    risk: { en: "Low", bn: "কম", level: "low" },
    returns: "6.5% – 8%",
  },
  {
    name: { en: "Gold Funds", bn: "গোল্ড ফান্ড" },
    purpose: { en: "Gold investment without storage hassle", bn: "রাখার ঝামেলা ছাড়াই সোনায় বিনিয়োগ" },
    horizon: { en: "3 – 5 Years", bn: "৩ – ৫ বছর" },
    risk: { en: "Medium", bn: "মাঝারি", level: "medium" },
    returns: "8% – 10%",
  },
  {
    name: { en: "Balanced Advantage (BAF)", bn: "ব্যালেন্সড অ্যাডভান্টেজ (BAF)" },
    purpose: { en: "Mix of equity and debt with lower risk", bn: "কম ঝুঁকিতে শেয়ার ও বন্ডের মিশ্রণ" },
    horizon: { en: "3 – 5 Years", bn: "৩ – ৫ বছর" },
    risk: { en: "Medium", bn: "মাঝারি", level: "medium" },
    returns: "10% – 12%",
  },
  {
    name: { en: "ELSS Tax Saver", bn: "ELSS ট্যাক্স সেভার" },
    purpose: { en: "Tax savings under Section 80C", bn: "Section 80C অনুযায়ী ট্যাক্স ছাড়" },
    horizon: { en: "3 Yrs (Lock-in)", bn: "৩ বছর (লক-ইন)" },
    risk: { en: "High", bn: "বেশি", level: "high" },
    returns: "12% – 15%",
  },
  {
    name: { en: "Large Cap Bluechips", bn: "লার্জ ক্যাপ ব্লুচিপ" },
    purpose: { en: "Top 100 largest and most stable Indian companies", bn: "দেশের শীর্ষ ১০০টি স্থিতিশীল বড় কোম্পানি" },
    horizon: { en: "5+ Years", bn: "৫+ বছর" },
    risk: { en: "Medium to High", bn: "মাঝারি থেকে বেশি", level: "medium" },
    returns: "11% – 13%",
  },
  {
    name: { en: "Flexi Cap Funds", bn: "ফ্লেক্সি ক্যাপ ফান্ড" },
    purpose: { en: "Growth across large, mid, and small caps", bn: "বড়, মাঝারি ও ছোট সব ধরনের কোম্পানিতে বিনিয়োগ" },
    horizon: { en: "5+ Years", bn: "৫+ বছর" },
    risk: { en: "High", bn: "বেশি", level: "high" },
    returns: "12% – 15%",
  },
  {
    name: { en: "Mid & Small Cap", bn: "মিড ও স্মল ক্যাপ" },
    purpose: { en: "High growth potential in emerging companies", bn: "দ্রুত বর্ধনশীল নতুন কোম্পানিতে বেশি বৃদ্ধির সুযোগ" },
    horizon: { en: "7 – 10+ Years", bn: "৭ – ১০+ বছর" },
    risk: { en: "Very High", bn: "খুব বেশি", level: "very-high" },
    returns: "14% – 18%+",
  },
];

export const INVEST_FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "basics",
    label: { en: "Basics", bn: "শুরু" },
    items: [
      {
        id: "basics-benefits",
        question: {
          en: "Why choose mutual funds over bank fixed deposits?",
          bn: "ব্যাংক ফিক্সড ডিপোজিটের (FD) চেয়ে মিউচুয়াল ফান্ড কেন ভালো?",
        },
        answer: {
          en: "Mutual funds invest across top companies and bonds under professional management, starting from ₹500/month. Compared to FDs, they offer higher long-term growth (equity funds have historically returned 12–15% p.a. vs. 6–7% in FDs), anytime withdrawals without penalty, and tax efficiency (long-term equity gains up to ₹1.25L/year are tax-free).",
          bn: "মিউচুয়াল ফান্ড মাসে মাত্র ₹৫০০ দিয়েই শুরু করা যায় এবং টাকা পেশাদার পরিচালনায় দেশের শীর্ষ কোম্পানি ও বন্ডে বিনিয়োগ হয়। FD-র তুলনায় তিনটি বড় সুবিধা: (১) বেশি দীর্ঘমেয়াদি রিটার্ন: FD-র ৬-৭%-এর বিপরীতে অতীতে ইকুইটি ফান্ড গড়ে ১২-১৫% বার্ষিক রিটার্ন দিয়েছে; (২) জরিমানা ছাড়া যেকোনো সময় টাকা তোলার সুবিধা; এবং (৩) দীর্ঘমেয়াদি ইকুইটি মুনাফায় বছরে প্রথম ₹১.২৫ লাখ পর্যন্ত ট্যাক্স-ফ্রি।",
        },
      },
      {
        id: "basics-2",
        question: {
          en: "Do I need a Demat account to invest?",
          bn: "মিউচুয়াল ফান্ডে বিনিয়োগ করতে কি Demat অ্যাকাউন্ট লাগবে?",
        },
        answer: {
          en: "No. Your units are held directly in your name with the fund house. A quick one-time KYC using PAN, Aadhaar, and bank details is all you need.",
          bn: "না, Demat অ্যাকাউন্ট লাগে না। ফান্ড ইউনিট সরাসরি আপনার নামেই ফান্ড হাউসে থাকে। প্যান, আধার ও ব্যাংক অ্যাকাউন্ট দিয়ে একবার পেপারলেস KYC করলেই শুরু করা যায়।",
        },
      },
      {
        id: "basics-3",
        question: {
          en: "What is the difference between SIP and Lump Sum?",
          bn: "SIP এবং লাম্পসাম (Lump Sum)-এর মধ্যে পার্থক্য কী?",
        },
        answer: {
          en: "An SIP invests a fixed sum monthly, averaging out market ups and downs. A lump sum is a one-time investment, ideal for bonuses, gratuity, or idle savings.",
          bn: "SIP হলো প্রতি মাসে নির্দিষ্ট টাকা জমানো, যা বাজারের ওঠানামার গড় করে ঝুঁকি কমায়। আর লাম্পসাম হলো এককালীন বিনিয়োগ, যা বোনাস, গ্র্যাচুইটি বা জমানো টাকার জন্য উপযুক্ত।",
        },
      },
      {
        id: "basics-swp",
        question: {
          en: "What is an SWP, and how does it provide monthly income?",
          bn: "SWP কী? এটি কীভাবে প্রতি মাসে নিয়মিত আয় বা পেনশন দেয়?",
        },
        answer: {
          en: "An SWP (Systematic Withdrawal Plan) works like the reverse of an SIP: it sends a fixed monthly payout from your invested corpus straight to your bank, while the remaining money keeps growing.",
          bn: "SIP-তে যেমন প্রতি মাসে টাকা জমানো হয়, SWP (Systematic Withdrawal Plan) তার উল্টো: আপনার জমানো ফান্ড থেকে প্রতি মাসে পেনশনের মতো নির্দিষ্ট টাকা আপনার ব্যাংকে আসে, আর বাকি টাকা ফান্ডেই বাড়তে থাকে।",
        },
      },
      {
        id: "basics-4",
        question: {
          en: "Can I pause, change, or stop my SIP anytime?",
          bn: "জরুরি প্রয়োজনে কি SIP সাময়িক বন্ধ বা পরিবর্তন করা যায়?",
        },
        answer: {
          en: "Yes, with zero fees or penalties to pause, change, or stop your SIP anytime. Just message on WhatsApp and we'll update it.",
          bn: "হ্যাঁ, কোনো চার্জ বা জরিমানা ছাড়াই যেকোনো সময় SIP পজ, পরিবর্তন বা বন্ধ করা যায়। শুধু WhatsApp-এ জানালেই হবে।",
        },
      },
      {
        id: "advisory-1",
        question: {
          en: "Why invest through an advisor instead of apps like Groww or Zerodha?",
          bn: "Groww বা Zerodha-র মতো অ্যাপ থাকা সত্ত্বেও ব্যক্তিগত পরামর্শ কেন জরুরি?",
        },
        answer: {
          en: "DIY apps handle transactions, not judgment. They won't stop you from panic-selling in a dip or tell you which fund fits your timeline. An advisor helps pick the right mix, keeps you steady through market swings, and handles reviews and tax statements.",
          bn: "Groww বা Zerodha কেবল লেনদেনের অ্যাপ; কোন ফান্ড আপনার সময়ের সাথে মানানসই তা বুঝিয়ে দেবে না, বা বাজার পড়লে তাড়াহুড়োয় বিক্রি করা আটকাবে না। একজন পরামর্শদাতা সঠিক ফান্ড বাছতে সাহায্য করেন, বাজারের ওঠানামায় স্থির রাখেন এবং নিয়মিত রিভিউ ও ট্যাক্স স্টেটমেন্ট সামলান।",
        },
      },
    ],
  },
  {
    id: "safety",
    label: { en: "Safety", bn: "নিরাপত্তা" },
    items: [
      {
        id: "safety-1",
        question: {
          en: "Does my money go into your personal account?",
          bn: "বিনিয়োগের টাকা কি আপনার ব্যক্তিগত অ্যাকাউন্টে যাবে?",
        },
        answer: {
          en: "Never. Money moves directly from your bank account to SEBI-regulated fund houses via official exchange platforms (BSE Star MF / NSE NMF), 100% in your name.",
          bn: "কখনোই নয়। টাকা সরাসরি আপনার ব্যাংক অ্যাকাউন্ট থেকে অফিসিয়াল এক্সচেঞ্জ প্ল্যাটফর্মের (BSE Star MF / NSE NMF) মাধ্যমে SEBI-নিয়ন্ত্রিত ফান্ড হাউসে যায় এবং ১০০% আপনার নামেই থাকে।",
        },
      },
      {
        id: "safety-2",
        question: {
          en: "Who protects my investment, and what if a fund company closes?",
          bn: "আমার জমানো টাকা কতটা সুরক্ষিত? ফান্ড কোম্পানি বন্ধ হলে কী হবে?",
        },
        answer: {
          en: "Mutual funds are SEBI-regulated, and your money stays with an independent custodian bank, never on a fund house's balance sheet. Even if an AMC shuts down, SEBI transfers your holdings or credits the money to your bank.",
          bn: "মিউচুয়াল ফান্ড SEBI দ্বারা নিয়ন্ত্রিত। আপনার টাকা ফান্ড কোম্পানির নিজস্ব অ্যাকাউন্টে নয়, একটি স্বাধীন কাস্টোডিয়ান ব্যাংকের কাছে থাকে। কোনো কোম্পানি বন্ধ হলেও SEBI-র তত্ত্বাবধানে টাকা অন্য ফান্ডে বা আপনার ব্যাংকে ফেরত আসে।",
        },
      },
      {
        id: "safety-3",
        question: {
          en: "Can I lose all my money in a mutual fund?",
          bn: "মিউচুয়াল ফান্ডে কি সমস্ত টাকা ডুবে যাওয়ার ঝুঁকি থাকে?",
        },
        answer: {
          en: "Diversified funds spread your money across 40–80+ companies, so losing everything is practically zero. Short-term dips happen, but holding quality equity funds for 5+ years has consistently beaten inflation.",
          bn: "ডাইভার্সিফায়েড ফান্ডে টাকা ৪০–৮০+ কোম্পানিতে ভাগ করা থাকে, তাই সব টাকা ডুবে যাওয়ার ঝুঁকি কার্যত নেই। স্বল্পমেয়াদে ওঠানামা থাকলেও ভালো ইকুইটি ফান্ড ৫+ বছর ধরে রাখলে অতীতে মূল্যবৃদ্ধিকে হারিয়ে লাভ দিয়েছে।",
        },
      },
      {
        id: "safety-4",
        question: {
          en: "What happens to my investments after my lifetime?",
          bn: "আমার অবর্তমানে এই জমানো টাকার কী হবে? নমিনি কীভাবে পাবেন?",
        },
        answer: {
          en: "Every folio has a registered nominee. If anything happens, we personally handle the paperwork so your family receives the funds smoothly.",
          bn: "প্রতিটি বিনিয়োগেই নমিনি থাকে। কোনো অঘটন ঘটলে নথিপত্র তৈরি থেকে নমিনির ব্যাংকে টাকা পৌঁছানো পর্যন্ত সমস্ত কাজ আমরা ব্যক্তিগতভাবে সামলাই।",
        },
      },
    ],
  },
  {
    id: "returns",
    label: { en: "Returns", bn: "রিটার্ন" },
    items: [
      {
        id: "returns-1",
        question: {
          en: "What returns can I realistically expect?",
          bn: "দীর্ঘমেয়াদে কেমন রিটার্ন আশা করা বাস্তবসম্মত?",
        },
        answer: {
          en: "Returns depend on the market and aren't guaranteed. Historically, diversified Indian equity funds have averaged 12–15% p.a. over 7–10 years, while hybrid and debt funds have averaged 7–9%.",
          bn: "রিটার্ন বাজারের ওপর নির্ভরশীল ও নির্দিষ্ট নয়। তবে অতীতে ৭–১০ বছরে ভালো ইকুইটি ফান্ড গড়ে ১২–১৫% এবং হাইব্রিড বা ডেট ফান্ড ৭–৯% বার্ষিক রিটার্ন দিয়েছে।",
        },
      },
      {
        id: "returns-guide",
        hasCategoryTable: true,
        question: {
          en: "Which fund category fits my goal? (Time Horizon & Return Guide)",
          bn: "কোন ধরনের ফান্ড আমার লক্ষ্যের জন্য সঠিক? (মেয়াদ ও রিটার্ন গাইড)",
        },
        answer: {
          en: "Different timelines call for different funds. Here is how categories line up from short-term parking to long-term wealth building:",
          bn: "মেয়াদ অনুযায়ী সঠিক ফান্ড বেছে নেওয়ার তালিকা (স্বল্পমেয়াদ থেকে দীর্ঘমেয়াদের ক্রমে):",
        },
      },
      {
        id: "returns-2",
        question: {
          en: "How quickly can I withdraw my money?",
          bn: "দরকার হলে কত দ্রুত টাকা তুলে ব্যাংকে পাওয়া যায়?",
        },
        answer: {
          en: "Open-ended equity funds credit your bank in 2–3 business days; liquid funds take 24 hours. Only tax-saving ELSS funds have a 3-year lock-in.",
          bn: "সাধারণ ওপেন-এন্ডেড ফান্ড থেকে ২–৩ কার্যদিবসে এবং লিকুইড ফান্ড থেকে ২৪ ঘণ্টায় ব্যাংকে টাকা আসে। শুধু ট্যাক্স-সেভিং ELSS ফান্ডে ৩ বছরের লক-ইন থাকে।",
        },
      },
    ],
  },
  {
    id: "tax",
    label: { en: "Taxes", bn: "ট্যাক্স" },
    items: [
      {
        id: "tax-1",
        question: {
          en: "How are mutual fund profits taxed?",
          bn: "মিউচুয়াল ফান্ডের মুনাফায় ট্যাক্স কীভাবে হিসেব হয়?",
        },
        answer: {
          en: "Under Finance Act 2024: equity gains held over 1 year (LTCG) are tax-free up to ₹1.25L/year and taxed at 12.5% above that. Gains under 1 year (STCG) are taxed at 20%. Debt fund gains follow your income tax slab.",
          bn: "বাজেট ২০২৪ নিয়ম অনুযায়ী: ইকুইটি ফান্ড ১ বছরের বেশি রাখলে (LTCG) বছরে ₹১.২৫ লাখ পর্যন্ত লাভ ট্যাক্স-ফ্রি, এর ওপরে ১২.৫% ট্যাক্স। ১ বছরের কমে (STCG) লাভের ওপর ২০% ট্যাক্স। ডেট ফান্ডে আপনার আয়কর স্ল্যাব অনুযায়ী ট্যাক্স প্রযোজ্য।",
        },
      },
      {
        id: "tax-2",
        question: {
          en: "Can mutual funds help me save income tax?",
          bn: "মিউচুয়াল ফান্ড কি ইনকাম ট্যাক্স (Section 80C) বাঁচাতে সাহায্য করে?",
        },
        answer: {
          en: "Yes. ELSS funds qualify for up to ₹1.5L/year deduction under Section 80C (old tax regime), with the shortest lock-in (3 years) among 80C options.",
          bn: "হ্যাঁ। পুরনো কর কাঠামোয় ELSS ফান্ডে Section 80C-তে বছরে ₹১.৫ লাখ পর্যন্ত ছাড় মেলে, যার লক-ইন মাত্র ৩ বছর (PPF ১৫ বছর, ট্যাক্স-FD ৫ বছর)।",
        },
      },
    ],
  },
];
