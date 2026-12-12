"use client";

import { useState } from "react";
import { GraduationCap } from "lucide-react";
import { ChildEducationCalculatorCard } from "@/components/calculators/child-education-calculator-card";
import { cn } from "@/lib/utils";

export function ChildEducationCalculatorToggle({ 
  calculatorType, 
  onCalculatorTypeChange 
}: { 
  calculatorType: string; 
  onCalculatorTypeChange: (type: string) => void; 
}) {
  return (
    <div className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto p-1 bg-stone-100/90 rounded-full border border-stone-200/70 gap-1 shrink-0">
      <button
        type="button"
        onClick={() => onCalculatorTypeChange("sip")}
        className={cn(
          "px-3 py-1 text-xs rounded-full font-medium transition-all text-center",
          calculatorType === "sip"
            ? "bg-white text-stone-900 shadow-2xs font-semibold"
            : "text-stone-600 hover:text-stone-900"
        )}
      >
        SIP
      </button>
      <button
        type="button"
        onClick={() => onCalculatorTypeChange("sip-swp")}
        className={cn(
          "px-3 py-1 text-xs rounded-full font-medium transition-all text-center",
          calculatorType === "sip-swp"
            ? "bg-white text-stone-900 shadow-2xs font-semibold"
            : "text-stone-600 hover:text-stone-900"
        )}
      >
        SIP + SWP
      </button>
    </div>
  );
}

export function ChildEducationCalculatorWithToggle() {
  const [calculatorType, setCalculatorType] = useState("sip");

  return (
    <div className="w-full max-w-3xl mx-auto">
      <ChildEducationCalculator
        calculatorType={calculatorType}
        onCalculatorTypeChange={setCalculatorType}
      />
    </div>
  );
}

export default function ChildEducationCalculator({
  calculatorType,
  onCalculatorTypeChange,
}: {
  calculatorType?: string;
  onCalculatorTypeChange?: (type: string) => void;
}) {
  const [internalCalculatorType, setInternalCalculatorType] = useState("sip");
  const effectiveCalculatorType = calculatorType !== undefined ? calculatorType : internalCalculatorType;
  const handleTypeChange = onCalculatorTypeChange ?? setInternalCalculatorType;

  return (
    <div className="w-full bg-white/95 rounded-2xl sm:rounded-3xl border border-stone-200/80 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all duration-200 overflow-hidden text-left">
      <div className="py-3.5 px-5 sm:py-4 sm:px-6 border-b border-stone-100 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white text-emerald-800 border border-stone-200/70 shadow-2xs flex items-center justify-center shrink-0">
            <GraduationCap className="h-[18px] w-[18px]" />
          </div>
          <div>
            <h3 className="text-[17px] sm:text-xl font-serif font-semibold text-stone-900 tracking-[-0.015em] leading-tight">
              Child Education Planner
            </h3>
            <p className="text-xs sm:text-[13px] text-stone-500 mt-0.5 leading-snug">
              {effectiveCalculatorType === "sip"
                ? "Estimate future college costs and the monthly SIP needed."
                : "Project annual college payouts and a graduation fund."}
            </p>
          </div>
        </div>

        <ChildEducationCalculatorToggle
          calculatorType={effectiveCalculatorType}
          onCalculatorTypeChange={handleTypeChange}
        />
      </div>
      <div className="p-4 sm:p-6">
        <div className="w-full">
          <ChildEducationCalculatorCard calculatorType={effectiveCalculatorType} />
        </div>
      </div>
    </div>
  );
}
