"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SimplePageHeader } from "@/components/ui/simple-page-header";
import { ServiceCard } from "@/components/ui/service-card";
import {
  INSURANCE_CATEGORIES,
  INSURANCE_POLICIES,
  type InsuranceCategory,
} from "@/lib/data/insurance";
import { cn } from "@/lib/utils";

export default function InsuranceContent() {
  const [activeCategory, setActiveCategory] = useState<InsuranceCategory>("health-life");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const id = hash.substring(1).toLowerCase();
      if (id === "health-insurance" || id === "life-insurance") {
        setActiveCategory("health-life");
      } else if (
        id === "two-wheeler-insurance" ||
        id === "four-wheeler-(car)-insurance" ||
        id.includes("vehicle") ||
        id.includes("wheeler")
      ) {
        setActiveCategory("vehicle");
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const filteredPolicies = INSURANCE_POLICIES.filter(
    (policy) => policy.category === activeCategory
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header & Filter */}
      <div className="flex flex-col items-center mb-6 sm:mb-8">
        <SimplePageHeader
          title="Insurance"
          description="Health, life, and motor cover with direct claim support."
        />

        <div className="inline-flex p-1 bg-stone-100/90 rounded-full border border-stone-200/70 overflow-x-auto no-scrollbar gap-1 max-w-full justify-start sm:justify-center">
          {INSURANCE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-3 sm:px-3.5 py-1.5 text-xs sm:text-[13px] rounded-full font-medium transition-all whitespace-nowrap text-center",
                activeCategory === category.id
                  ? "bg-white text-stone-900 shadow-xs font-semibold"
                  : "text-stone-600 hover:text-stone-900"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Policy Cards */}
      <div className="space-y-5 sm:space-y-7">
        {filteredPolicies.map((policy) => (
          <ServiceCard
            key={policy.id}
            id={policy.id}
            title={policy.title}
            icon={policy.icon}
            highlights={policy.highlights}
            documents={policy.documents}
            process={policy.process}
            costs={policy.costs}
            costsTabLabel="Premiums"
            isExpanded={!!expandedCards[policy.id]}
            onToggleDetails={() => toggleDetails(policy.id)}
          />
        ))}
      </div>

      {/* Cross-Navigation Next Step */}
      <div className="mt-8 sm:mt-10 pt-2 sm:pt-4 text-center">
        <p className="text-sm text-stone-500">
          Protection sorted? See how SIPs build long-term wealth.
        </p>
        <Link
          href="/invest"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-900 mt-1.5 transition-colors group"
        >
          <span>Explore Mutual Funds &amp; SIPs</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
