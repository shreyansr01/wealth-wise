"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SimplePageHeader } from "@/components/ui/simple-page-header";
import { ServiceCard } from "@/components/ui/service-card";
import { useMobileFilterScroll } from "@/hooks/use-mobile-filter-scroll";
import {
  DOCUMENT_CATEGORIES,
  DOCUMENT_SERVICES,
  type DocumentCategory,
} from "@/lib/data/documents";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export default function DocumentsContent() {
  const { firstName: clientFirstName } = siteConfig;

  const [activeCategory, setActiveCategory] = useState<DocumentCategory>("all");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const { filterScrollRef, cancelAnimation, scrollForSelection } = useMobileFilterScroll();

  const toggleDetails = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCategorySelect = useCallback(
    (category: DocumentCategory, index: number) => {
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
      if (
        id.includes("pan") ||
        id.includes("aadhaar") ||
        id.includes("voter") ||
        id.includes("ration") ||
        id.includes("birth") ||
        id.includes("passport") ||
        id.includes("marriage")
      ) {
        handleCategorySelect("personal", 1);
      } else if (
        id.includes("driving") ||
        id.includes("licence") ||
        id.includes("vehicle") ||
        id.includes("ownership") ||
        id.includes("rto")
      ) {
        handleCategorySelect("vehicle", 2);
      } else if (
        id.includes("tax") ||
        id.includes("trade") ||
        id.includes("agreement") ||
        id.includes("affidavit") ||
        id.includes("business") ||
        id.includes("p.tax")
      ) {
        handleCategorySelect("business", 3);
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [handleCategorySelect]);

  const filteredServices = DOCUMENT_SERVICES.filter(
    (service) => activeCategory === "all" || service.category === activeCategory
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
      {/* Header & Segmented Category Filter */}
      <div className="flex flex-col items-center">
        <SimplePageHeader
          title="Document &amp; Legal Services"
          description="Assistance with government IDs, vehicle paperwork, trade permits, and tax filing."
        />

        <div
          ref={filterScrollRef}
          onTouchStart={cancelAnimation}
          className="inline-flex p-1 bg-stone-100/90 rounded-full border border-stone-200/70 overflow-x-auto no-scrollbar gap-1 max-w-full justify-start sm:justify-center"
        >
          {DOCUMENT_CATEGORIES.map((category, idx) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategorySelect(category.id, idx)}
              className={cn(
                "px-3 sm:px-3.5 py-1.5 text-xs rounded-full font-medium transition-all whitespace-nowrap text-center shrink-0",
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

      {/* Service Cards */}
      <div className="space-y-6 sm:space-y-8">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            id={service.id}
            title={service.title}
            icon={service.icon}
            highlights={service.highlights}
            documents={service.documents}
            process={service.process}
            costs={service.costs}
            whatsAppUrl={getWhatsAppUrl(`Hi ${clientFirstName}, ${service.whatsAppPrompt}`)}
            isExpanded={!!expandedCards[service.id]}
            onToggleDetails={() => toggleDetails(service.id)}
            extraAnchors={
              service.id === "income-tax-filing" ? (
                <>
                  <span id="income-tax-filing-(itr)" className="absolute -top-28 pointer-events-none" />
                  <span id="income-tax-filing-services" className="absolute -top-28 pointer-events-none" />
                </>
              ) : undefined
            }
          />
        ))}
      </div>

      {/* Cross-Navigation Next Step */}
      <div className="pt-2 sm:pt-4 text-center">
        <p className="text-xs sm:text-sm text-stone-500">
          Need coverage for your health, life, or vehicle?
        </p>
        <Link
          href="/insurance"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-900 mt-1.5 transition-colors group"
        >
          <span>Explore Insurance Plans</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
