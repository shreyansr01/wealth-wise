"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { SimplePageHeader } from "@/components/ui/simple-page-header";
import { ServiceCard } from "@/components/ui/service-card";
import InvestFaq from "@/components/landing/invest-faq";
import { MUTUAL_FUND_DATA } from "@/lib/data/invest";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export default function InvestContent() {
  const { firstName: clientFirstName } = siteConfig;
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
      <SimplePageHeader
        title="Mutual Funds &amp; SIPs"
        description="Goal-focused SIPs, curated mutual funds, and regular portfolio reviews."
      />

      <ServiceCard
        id="mutual-funds"
        title={MUTUAL_FUND_DATA.title}
        icon={TrendingUp}
        highlights={MUTUAL_FUND_DATA.highlights}
        documents={MUTUAL_FUND_DATA.documents}
        process={MUTUAL_FUND_DATA.process}
        costs={MUTUAL_FUND_DATA.costs}
        costsTabLabel="Fees & Taxes"
        whatsAppUrl={getWhatsAppUrl(`Hi ${clientFirstName}, ${MUTUAL_FUND_DATA.whatsAppPrompt}`)}
        ctaLabel="Start SIP on WhatsApp"
        isExpanded={isDetailsExpanded}
        onToggleDetails={() => setIsDetailsExpanded((prev) => !prev)}
      />

      {/* FAQ Section */}
      <div id="mutual-fund-faq" className="scroll-mt-28 pt-8 sm:pt-14">
        <InvestFaq />
      </div>

      {/* Cross-Navigation Next Step */}
      <div className="pt-2 sm:pt-4 text-center">
        <p className="text-xs sm:text-sm text-stone-500">
          Want to see how your money could grow over time?
        </p>
        <Link
          href="/calculators"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-900 mt-1.5 transition-colors group"
        >
          <span>Calculate Potential Returns</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
