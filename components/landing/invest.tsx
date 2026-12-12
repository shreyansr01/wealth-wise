"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { SimplePageHeader } from "@/components/ui/simple-page-header";
import { ServiceCard } from "@/components/ui/service-card";
import InvestFaq from "@/components/landing/invest-faq";
import { MUTUAL_FUND_DATA } from "@/lib/data/invest";

export default function InvestContent() {
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);

  return (
    <div className="max-w-4xl mx-auto">
      <SimplePageHeader
        title="Mutual Funds &amp; SIPs"
        description="Goal-based SIPs, clear fund choices, and regular reviews."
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
        isExpanded={isDetailsExpanded}
        onToggleDetails={() => setIsDetailsExpanded((prev) => !prev)}
      />

      {/* FAQ Section */}
      <div id="mutual-fund-faq" className="scroll-mt-24 pt-10 sm:pt-14">
        <InvestFaq />
      </div>

      {/* Cross-Navigation Next Step */}
      <div className="mt-8 sm:mt-10 pt-2 sm:pt-4 text-center">
        <p className="text-sm text-stone-500">
          Want to run the numbers?
        </p>
        <Link
          href="/calculators"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-900 mt-1.5 transition-colors group"
        >
          <span>Try the Financial Calculators</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
