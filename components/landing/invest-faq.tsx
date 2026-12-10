"use client";

import { useEffect, useState } from "react";
import { AnimatedSection } from "@/components/ui/animated-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useMobileFilterScroll } from "@/hooks/use-mobile-filter-scroll";
import {
  CATEGORY_GUIDE_DATA,
  INVEST_FAQ_CATEGORIES,
  type CategoryGuideRow,
  type FaqLanguage,
} from "@/lib/data/invest-faq";
import { cn } from "@/lib/utils";

const RISK_BADGE_CLASSES: Record<CategoryGuideRow["risk"]["level"], string> = {
  "very-low": "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  low: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  medium: "bg-amber-50 text-amber-800 border-amber-200/80",
  high: "bg-rose-50 text-rose-800 border-rose-200/80",
  "very-high": "bg-rose-50 text-rose-800 border-rose-200/80",
};

export default function InvestFaq() {
  const [lang, setLang] = useState<FaqLanguage>("en");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { filterScrollRef, cancelAnimation, scrollForSelection, alignImmediate } =
    useMobileFilterScroll();

  const handleCategorySelect = (categoryId: string, index: number) => {
    setActiveCategory(categoryId);
    scrollForSelection(index, { alignToChild: true });
  };

  // Keep active filter properly aligned at the left edge when language switches
  useEffect(() => {
    const activeIndex =
      activeCategory === "all"
        ? 0
        : INVEST_FAQ_CATEGORIES.findIndex((c) => c.id === activeCategory) + 1;

    const frameId = requestAnimationFrame(() => alignImmediate(activeIndex));
    return () => cancelAnimationFrame(frameId);
  }, [lang, activeCategory, alignImmediate]);

  const displayedItems =
    activeCategory === "all"
      ? INVEST_FAQ_CATEGORIES.flatMap((cat) => cat.items)
      : (INVEST_FAQ_CATEGORIES.find((c) => c.id === activeCategory)?.items ?? []);

  return (
    <AnimatedSection animation="fade-up" delay={50} duration={350}>
      <div className={cn("w-full", lang === "bn" ? "font-bengali" : "font-sans")}>
        {/* Header & Segmented Filter */}
        <div className="text-center mb-6 sm:mb-7 flex flex-col items-center">
          <div className="inline-flex p-1 bg-stone-100/90 rounded-full border border-stone-200/70 mb-3.5 shadow-2xs">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "px-3.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer",
                lang === "en"
                  ? "bg-white text-stone-900 shadow-xs font-semibold"
                  : "text-stone-600 hover:text-stone-900"
              )}
              aria-pressed={lang === "en"}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={cn(
                "px-3.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer font-bengali",
                lang === "bn"
                  ? "bg-white text-stone-900 shadow-xs font-semibold"
                  : "text-stone-600 hover:text-stone-900"
              )}
              aria-pressed={lang === "bn"}
            >
              বাংলা
            </button>
          </div>

          <h2
            className={cn(
              "tracking-tight mb-2",
              lang === "bn"
                ? "text-2xl sm:text-3xl font-bold font-bengali text-stone-900"
                : "text-xl sm:text-2xl font-bold font-serif text-stone-900"
            )}
          >
            {lang === "en" ? "Frequently Asked Questions" : "সাধারণ জিজ্ঞাসা ও উত্তর"}
          </h2>
          <p
            className={cn(
              "text-stone-600 max-w-md mx-auto mb-4",
              lang === "bn"
                ? "text-xs sm:text-[13.5px] leading-relaxed font-bengali"
                : "text-xs sm:text-sm leading-normal text-pretty font-sans"
            )}
          >
            {lang === "en"
              ? "Clear answers on safety, returns, withdrawals, and taxes before you invest."
              : "টাকার নিরাপত্তা, রিটার্ন, উইথড্রয়াল ও ট্যাক্স সংক্রান্ত জরুরি তথ্য।"}
          </p>

          <div
            ref={filterScrollRef}
            onTouchStart={cancelAnimation}
            className="inline-flex p-1 bg-stone-100/90 rounded-full border border-stone-200/70 overflow-x-auto no-scrollbar gap-1 max-w-full justify-start sm:justify-center"
          >
            <button
              type="button"
              onClick={() => handleCategorySelect("all", 0)}
              className={cn(
                "px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap text-center cursor-pointer shrink-0",
                lang === "bn" && "font-bengali text-xs sm:text-[13px]",
                activeCategory === "all"
                  ? "bg-white text-stone-900 shadow-xs font-semibold"
                  : "text-stone-600 hover:text-stone-900"
              )}
            >
              {lang === "en" ? "All Questions" : "সব প্রশ্ন"}
            </button>
            {INVEST_FAQ_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id, idx + 1)}
                className={cn(
                  "px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap text-center cursor-pointer shrink-0",
                  lang === "bn" && "font-bengali text-xs sm:text-[13px]",
                  activeCategory === cat.id
                    ? "bg-white text-stone-900 shadow-xs font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                )}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Unified FAQ Card */}
        <div className="bg-white/95 rounded-2xl sm:rounded-3xl shadow-2xs border border-stone-200/80 p-5 sm:p-7 text-left font-sans">
          <Accordion type="single" collapsible defaultValue="faq-0">
            {displayedItems.map((item, idx) => (
              <AccordionItem
                key={`${item.id}-${idx}`}
                value={`faq-${idx}`}
                className="border-b border-stone-100 last:border-b-0"
              >
                <AccordionTrigger
                  className={cn(
                    "text-left font-medium text-stone-900 hover:text-emerald-800 hover:no-underline py-3.5 sm:py-4 group",
                    lang === "bn"
                      ? "text-sm sm:text-base font-bengali leading-relaxed"
                      : "text-xs sm:text-sm font-sans leading-snug"
                  )}
                >
                  <span className="pr-4">{item.question[lang]}</span>
                </AccordionTrigger>
                <AccordionContent
                  className={cn(
                    "text-stone-600 pb-3.5 sm:pb-4 pr-2 sm:pr-4",
                    lang === "bn"
                      ? "text-xs sm:text-[14px] font-bengali leading-relaxed"
                      : "text-xs sm:text-[13px] font-sans leading-relaxed"
                  )}
                >
                  <p>{item.answer[lang]}</p>

                  {item.hasCategoryTable && (
                    <div className="mt-4 rounded-xl border border-stone-200/80 bg-stone-50/60 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[520px]">
                          <thead>
                            <tr
                              className={cn(
                                "border-b border-stone-200/80 bg-stone-100/90 text-stone-700 font-semibold",
                                lang === "bn" ? "text-xs sm:text-[13px] font-bengali" : "text-xs font-sans"
                              )}
                            >
                              <th className="w-[42%] px-4 py-3">
                                {lang === "en" ? "Category & Purpose" : "ফান্ডের ধরন ও উদ্দেশ্য"}
                              </th>
                              <th className="w-[22%] px-4 py-3 whitespace-nowrap">
                                {lang === "en" ? "Time Horizon" : "প্রয়োজনীয় সময়সীমা"}
                              </th>
                              <th className="w-[18%] px-4 py-3 whitespace-nowrap">
                                {lang === "en" ? "Risk Level" : "ঝুঁকির মাত্রা"}
                              </th>
                              <th className="w-[18%] px-4 py-3 whitespace-nowrap">
                                {lang === "en" ? "Expected Return" : "সম্ভাব্য রিটার্ন"}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-100 bg-white">
                            {CATEGORY_GUIDE_DATA.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-stone-50/70 transition-colors">
                                <td className="px-4 py-3 sm:py-3.5">
                                  <div className="flex items-start gap-2.5">
                                    <span className="w-5 h-5 rounded-full bg-stone-100 text-stone-600 font-semibold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5 border border-stone-200/70">
                                      {rIdx + 1}
                                    </span>
                                    <div>
                                      <div
                                        className={cn(
                                          "font-semibold text-stone-900 leading-snug",
                                          lang === "bn"
                                            ? "text-xs sm:text-[14px] font-bengali"
                                            : "text-xs sm:text-[13px] font-sans"
                                        )}
                                      >
                                        {row.name[lang]}
                                      </div>
                                      <div
                                        className={cn(
                                          "text-stone-500 mt-0.5 font-normal leading-normal",
                                          lang === "bn"
                                            ? "text-[11.5px] sm:text-xs font-bengali"
                                            : "text-[11px] font-sans"
                                        )}
                                      >
                                        {row.purpose[lang]}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td
                                  className={cn(
                                    "px-4 py-3 sm:py-3.5 whitespace-nowrap text-stone-700 font-medium",
                                    lang === "bn"
                                      ? "text-xs sm:text-[13.5px] font-bengali"
                                      : "text-xs sm:text-sm font-sans"
                                  )}
                                >
                                  {row.horizon[lang]}
                                </td>
                                <td className="px-4 py-3 sm:py-3.5 whitespace-nowrap">
                                  <span
                                    className={cn(
                                      "inline-block px-2.5 py-0.5 rounded-full font-medium border",
                                      lang === "bn" ? "text-[11px] font-bengali" : "text-[10px] font-sans",
                                      RISK_BADGE_CLASSES[row.risk.level]
                                    )}
                                  >
                                    {row.risk[lang]}
                                  </span>
                                </td>
                                <td
                                  className={cn(
                                    "px-4 py-3 sm:py-3.5 whitespace-nowrap font-bold text-stone-900 tabular-nums",
                                    lang === "bn"
                                      ? "text-xs sm:text-sm font-bengali"
                                      : "text-xs sm:text-[13px] font-sans"
                                  )}
                                >
                                  {row.returns}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div
                        className={cn(
                          "px-3.5 py-2.5 bg-stone-100/60 border-t border-stone-200/60 text-stone-500",
                          lang === "bn" ? "text-[11.5px] font-bengali leading-normal" : "text-[10px] font-sans italic"
                        )}
                      >
                        {lang === "en"
                          ? "* Based on historical market cycles. Organized from shortest to longest investment horizon."
                          : "* বিগত বছরগুলোর বাজারভিত্তিক গড়ের ওপর নির্ভরশীল। স্বল্পমেয়াদ থেকে দীর্ঘমেয়াদের ক্রমানুসারে সাজানো।"}
                      </div>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Quiet Regulatory Disclaimer */}
        <p
          className={cn(
            "text-stone-400 text-center mt-3 leading-relaxed",
            lang === "bn" ? "text-xs font-bengali" : "text-[11px] font-sans"
          )}
        >
          {lang === "en"
            ? "Mutual fund investments are subject to market risks. Read all scheme-related documents carefully before investing."
            : "মিউচুয়াল ফান্ড বিনিয়োগ বাজারগত ঝুঁকি সাপেক্ষ। বিনিয়োগ করার পূর্বে স্কিম সম্পর্কিত সমস্ত নথি সতর্কতার সাথে পড়ুন।"}
        </p>
      </div>
    </AnimatedSection>
  );
}
