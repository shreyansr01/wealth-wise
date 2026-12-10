"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SimplePageHeader } from "@/components/ui/simple-page-header";
import { useMobileFilterScroll } from "@/hooks/use-mobile-filter-scroll";
import InvestmentCalculator from "@/components/calculators/investment-return-calculator";
import { ChildEducationCalculatorWithToggle } from "@/components/calculators/child-education-planner";
import ChildMarriageCalculator from "@/components/calculators/child-marriage-planner";
import RetirementPlanner from "@/components/calculators/retirement-planner";
import { cn } from "@/lib/utils";

type CalculatorCategory = "all" | "investment" | "education" | "retirement" | "marriage";

const CALCULATOR_CATEGORIES: { id: CalculatorCategory; label: string }[] = [
  { id: "all", label: "All Planners" },
  { id: "investment", label: "SIP / Lump Sum" },
  { id: "education", label: "Child Education" },
  { id: "retirement", label: "Retirement" },
  { id: "marriage", label: "Child Marriage" },
];

export default function CalculatorsContent() {
  const [activeCategory, setActiveCategory] = useState<CalculatorCategory>("all");
  const { filterScrollRef, cancelAnimation, scrollForSelection } = useMobileFilterScroll();

  const handleCategorySelect = useCallback(
    (category: CalculatorCategory, index: number) => {
      setActiveCategory(category);
      scrollForSelection(index);
    },
    [scrollForSelection]
  );

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const id = hash.substring(1).toLowerCase();
      if (id.includes("investment")) {
        handleCategorySelect("investment", 1);
      } else if (id.includes("education")) {
        handleCategorySelect("education", 2);
      } else if (id.includes("income") || id.includes("retirement")) {
        handleCategorySelect("retirement", 3);
      } else if (id.includes("marriage") || id.includes("wedding")) {
        handleCategorySelect("marriage", 4);
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [handleCategorySelect]);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header & Category Filter */}
      <div className="flex flex-col items-center mb-5 sm:mb-6">
        <SimplePageHeader
          title="Financial Calculators"
          description="Plan your investments, education funds, retirement corpus, and life milestones."
          className="mb-4 sm:mb-5"
        />

        <div
          ref={filterScrollRef}
          onTouchStart={cancelAnimation}
          className="inline-flex p-1 bg-stone-100/90 rounded-full border border-stone-200/70 overflow-x-auto no-scrollbar gap-1 max-w-full justify-start sm:justify-center"
        >
          {CALCULATOR_CATEGORIES.map((category, idx) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategorySelect(category.id, idx)}
              className={cn(
                "px-3.5 py-1.5 text-xs rounded-full font-medium transition-all shrink-0",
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

      {/* Calculator Cards */}
      <div className="space-y-8 sm:space-y-10">
        {(activeCategory === "all" || activeCategory === "investment") && (
          <div id="investment-calculator" className="scroll-mt-28">
            <InvestmentCalculator />
          </div>
        )}

        {(activeCategory === "all" || activeCategory === "education") && (
          <div id="child-education-calculator" className="scroll-mt-28">
            <ChildEducationCalculatorWithToggle />
          </div>
        )}

        {(activeCategory === "all" || activeCategory === "retirement") && (
          <div id="income-planning-calculator" className="scroll-mt-28">
            <RetirementPlanner />
          </div>
        )}

        {(activeCategory === "all" || activeCategory === "marriage") && (
          <div id="child-marriage-calculator" className="scroll-mt-28">
            <ChildMarriageCalculator />
          </div>
        )}
      </div>

      {/* Cross-Navigation Next Step */}
      <div className="mt-8 sm:mt-10 pt-2 sm:pt-4 text-center">
        <p className="text-xs sm:text-sm text-stone-500">
          Ready to start investing toward your goals?
        </p>
        <Link
          href="/invest"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-900 mt-1.5 transition-colors group"
        >
          <span>Explore Mutual Fund Investments</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
