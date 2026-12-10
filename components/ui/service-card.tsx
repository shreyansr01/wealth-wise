"use client";

import type { ElementType, ReactNode } from "react";
import { Check, ChevronDown, FileText, MessageCircle } from "lucide-react";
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
  whatsAppUrl: string;
  ctaLabel?: string;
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
  whatsAppUrl,
  ctaLabel = "Inquire on WhatsApp",
  isExpanded,
  onToggleDetails,
  extraAnchors,
}: ServiceCardProps) {
  return (
    <AnimatedSection
      animation="fade-up"
      delay={0}
      duration={350}
      className={cn("scroll-mt-28", extraAnchors && "relative")}
      id={id}
    >
      {extraAnchors}
      <div className="bg-white/95 rounded-2xl sm:rounded-3xl border border-stone-200/80 p-4 sm:p-7 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all duration-200 text-left">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800 border border-stone-200/60 flex-shrink-0">
              <Icon className="w-5 h-5 text-emerald-800" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 leading-tight">
              {title}
            </h3>
          </div>

          {/* Desktop Direct WhatsApp CTA */}
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium text-xs shadow-2xs hover:shadow-xs transition-all flex-shrink-0"
            aria-label={`${ctaLabel} for ${title}`}
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-100" />
            <span>{ctaLabel}</span>
          </a>
        </div>

        {/* Symmetrical 2x2 Highlights Grid */}
        <div className="mt-4 sm:mt-5">
          <ul className="grid gap-2 sm:grid-cols-2 sm:gap-x-6">
            {highlights.map((raw, idx) => {
              const item = parseDetailItem(raw);
              return (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-stone-700 leading-snug font-normal"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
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
          <button
            type="button"
            onClick={onToggleDetails}
            className="w-full flex items-center justify-between text-xs font-medium text-stone-500 hover:text-stone-900 py-1 transition-colors group"
            aria-expanded={isExpanded}
          >
            <span className="flex items-center gap-2 min-w-0 pr-2 text-left">
              <FileText className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-600 transition-colors flex-shrink-0" />
              <span className="leading-snug">
                {isExpanded ? "Hide details" : "View details"}
              </span>
            </span>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-stone-400 group-hover:text-stone-700 transition-transform duration-200 flex-shrink-0",
                isExpanded && "rotate-180"
              )}
            />
          </button>

          {isExpanded && (
            <div className="mt-3 pt-1 font-sans">
              <Tabs defaultValue="process" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-stone-100/90 p-1 rounded-xl border border-stone-200/60 h-auto">
                  <TabsTrigger
                    value="process"
                    className="text-[11px] sm:text-xs py-1.5 px-1 sm:px-3 rounded-lg font-medium text-stone-600 data-[state=active]:bg-white data-[state=active]:text-stone-900 data-[state=active]:shadow-xs transition-all"
                  >
                    How It Works
                  </TabsTrigger>
                  <TabsTrigger
                    value="documents"
                    className="text-[11px] sm:text-xs py-1.5 px-1 sm:px-3 rounded-lg font-medium text-stone-600 data-[state=active]:bg-white data-[state=active]:text-stone-900 data-[state=active]:shadow-xs transition-all"
                  >
                    Documents
                  </TabsTrigger>
                  <TabsTrigger
                    value="costs"
                    className="text-[11px] sm:text-xs py-1.5 px-1 sm:px-3 rounded-lg font-medium text-stone-600 data-[state=active]:bg-white data-[state=active]:text-stone-900 data-[state=active]:shadow-xs transition-all"
                  >
                    {costsTabLabel}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="process" className="pt-3 focus-visible:outline-none">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {process.map((raw, idx) => {
                      const item = parseDetailItem(raw);
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl bg-stone-50/70 border border-stone-200/50"
                        >
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <div className="text-xs">
                            {item.hasTitle ? (
                              <>
                                <span className="font-semibold text-stone-900 block">{item.title}</span>
                                <span className="text-stone-600 mt-0.5 block leading-relaxed">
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
                  <div className="grid gap-2 sm:grid-cols-2">
                    {documents.map((raw, idx) => {
                      const item = parseDetailItem(raw);
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl bg-stone-50/70 border border-stone-200/50"
                        >
                          <FileText className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <div className="text-xs">
                            {item.hasTitle ? (
                              <>
                                <span className="font-semibold text-stone-900 block">{item.title}</span>
                                <span className="text-stone-600 mt-0.5 block leading-relaxed">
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

                <TabsContent value="costs" className="pt-3 focus-visible:outline-none">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {costs.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 sm:p-3 rounded-xl bg-stone-50/70 border border-stone-200/50 flex flex-col justify-between"
                      >
                        <span className="text-[11px] font-medium text-stone-500">{item.label}</span>
                        <span className="text-xs font-semibold text-stone-900 mt-0.5">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>

        {/* Mobile WhatsApp Action */}
        <div className="mt-4 sm:hidden">
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 h-10 px-5 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white rounded-full font-medium text-xs shadow-2xs transition-all"
            aria-label={`${ctaLabel} for ${title}`}
          >
            <MessageCircle className="w-4 h-4 text-emerald-100" />
            <span>{ctaLabel}</span>
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
