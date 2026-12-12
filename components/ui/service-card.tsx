"use client";

import type { ElementType, ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface ServiceDetailItem {
  title: string;
  desc: string;
}

export interface ServiceCostItem {
  label: string;
  value: string;
}

export interface ServiceCardProps {
  id?: string;
  title: string;
  icon: ElementType;
  highlights: (string | ServiceDetailItem)[];
  documents: (string | ServiceDetailItem)[];
  process: (string | ServiceDetailItem)[];
  costs: ServiceCostItem[];
  costsTabLabel?: string;
  isExpanded: boolean;
  onToggleDetails: () => void;
  extraAnchors?: ReactNode;
}

function parseDetailItem(item: string | ServiceDetailItem): {
  hasTitle: boolean;
  title: string;
  desc: string;
} {
  if (typeof item !== "string") {
    return { hasTitle: true, title: item.title, desc: item.desc };
  }
  const colonIdx = item.indexOf(":");
  if (colonIdx === -1) {
    return { hasTitle: false, title: "", desc: item };
  }
  return {
    hasTitle: true,
    title: item.slice(0, colonIdx).trim(),
    desc: item.slice(colonIdx + 1).trim(),
  };
}

/**
 * Shared expandable service card used across Insurance, Investments, and Documents pages.
 */
export function ServiceCard({
  id,
  title,
  icon: Icon,
  highlights,
  documents,
  process,
  costs,
  costsTabLabel = "Fees",
  isExpanded,
  onToggleDetails,
  extraAnchors,
}: ServiceCardProps) {
  return (
    <AnimatedSection
      animation="fade-up"
      delay={0}
      duration={350}
      className={cn("scroll-mt-20 sm:scroll-mt-24", extraAnchors && "relative")}
      id={id}
    >
      {extraAnchors}
      <div className="bg-white/95 rounded-2xl sm:rounded-3xl border border-stone-200/80 p-5 sm:p-7 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all duration-200 text-left">
        {/* Header Row */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800 border border-stone-200/60 flex-shrink-0">
            <Icon className="w-5 h-5 text-emerald-800" />
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold font-serif text-stone-900 tracking-[-0.015em] leading-tight min-w-0">
            {title}
          </h3>
        </div>

        {/* Symmetrical 2x2 Highlights Grid */}
        <div className="mt-4 sm:mt-5">
          <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3">
            {highlights.map((raw, idx) => {
              const item = parseDetailItem(raw);
              return (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-stone-700 leading-relaxed font-normal"
                >
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                  {item.hasTitle ? (
                    <span>
                      <strong className="font-semibold text-stone-900">{item.title}:</strong>{" "}
                      <span className="text-stone-600">{item.desc}</span>
                    </span>
                  ) : (
                    <span>{item.desc}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Requirements & Process Drawer Toggle */}
        <div className="mt-4 sm:mt-5 pt-3 border-t border-stone-100">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onToggleDetails}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-stone-600 hover:text-stone-900 min-h-[36px] py-1 transition-colors group"
              aria-expanded={isExpanded}
            >
              <span>{isExpanded ? "Hide details" : "View details"}</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-stone-400 group-hover:text-stone-700 transition-transform duration-200 flex-shrink-0",
                  isExpanded && "rotate-180"
                )}
              />
            </button>
          </div>

          {isExpanded && (
            <div className="mt-3 pt-1 font-sans">
              <Tabs defaultValue="process" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-stone-100/90 p-1 rounded-xl border border-stone-200/60 h-auto">
                  <TabsTrigger
                    value="process"
                    className="text-xs sm:text-[13px] py-1.5 px-1 sm:px-3 rounded-lg font-medium text-stone-600 data-[state=active]:bg-white data-[state=active]:text-stone-900 data-[state=active]:shadow-xs transition-all"
                  >
                    How It Works
                  </TabsTrigger>
                  <TabsTrigger
                    value="documents"
                    className="text-xs sm:text-[13px] py-1.5 px-1 sm:px-3 rounded-lg font-medium text-stone-600 data-[state=active]:bg-white data-[state=active]:text-stone-900 data-[state=active]:shadow-xs transition-all"
                  >
                    Documents
                  </TabsTrigger>
                  <TabsTrigger
                    value="costs"
                    className="text-xs sm:text-[13px] py-1.5 px-1 sm:px-3 rounded-lg font-medium text-stone-600 data-[state=active]:bg-white data-[state=active]:text-stone-900 data-[state=active]:shadow-xs transition-all"
                  >
                    {costsTabLabel}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="process" className="pt-3 focus-visible:outline-none">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {process.map((raw, idx) => {
                      const item = parseDetailItem(raw);
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 sm:p-3.5 rounded-xl bg-stone-50/70 border border-stone-200/50"
                        >
                          <span className="w-5 h-5 rounded-full bg-stone-200/70 text-stone-700 text-[11px] font-semibold flex items-center justify-center flex-shrink-0 mt-[1px] tabular-nums">
                            {idx + 1}
                          </span>
                          <div className="text-[13px] leading-snug">
                            {item.hasTitle ? (
                              <>
                                <span className="font-semibold text-stone-900 block leading-snug">{item.title}</span>
                                <span className="text-stone-600 mt-1 block leading-relaxed">
                                  {item.desc}
                                </span>
                              </>
                            ) : (
                              <span className="text-stone-700 leading-relaxed">{item.desc}</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="pt-3 focus-visible:outline-none">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {documents.map((raw, idx) => {
                      const item = parseDetailItem(raw);
                      return (
                        <div
                          key={idx}
                          className="p-3 sm:p-3.5 rounded-xl bg-stone-50/70 border border-stone-200/50 text-[13px] leading-snug"
                        >
                          {item.hasTitle ? (
                            <>
                              <span className="font-semibold text-stone-900 block leading-snug">{item.title}</span>
                              <span className="text-stone-600 mt-1 block leading-relaxed">
                                {item.desc}
                              </span>
                            </>
                          ) : (
                            <span className="text-stone-700 leading-relaxed">{item.desc}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </TabsContent>

                <TabsContent value="costs" className="pt-3 focus-visible:outline-none">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {costs.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 sm:p-3.5 rounded-xl bg-stone-50/70 border border-stone-200/50 flex flex-col justify-between"
                      >
                        <span className="text-xs font-medium text-stone-500">{item.label}</span>
                        <span className="text-[13px] sm:text-sm font-semibold text-stone-900 mt-1 tabular-nums">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
