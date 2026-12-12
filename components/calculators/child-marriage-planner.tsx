"use client";

import { useState, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { FormattedInput } from "@/components/ui/formatted-input";
import { Button } from "@/components/ui/button";
import { formatLargeNumber } from "@/lib/number-formatting";
import { calculateMarriagePlan, MarriagePlanResult } from "@/lib/calculators";
import { getWhatsAppUrl } from "@/lib/site-config";
import { CheckCircle, HeartHandshake, MessageCircle } from "lucide-react";

export default function ChildMarriageCalculator() {
  const [currentAge, setCurrentAge] = useState("5");
  const [marriageAge, setMarriageAge] = useState("25");
  const [estimatedExpenditure, setEstimatedExpenditure] = useState("1500000");
  const [inflationRate, setInflationRate] = useState("6");
  const [amountSaved, setAmountSaved] = useState("");
  const [expectedReturn, setExpectedReturn] = useState("12");

  // Validation checks
  const errors = useMemo(() => {
    const errs: Record<string, string> = {};

    const age = parseInt(currentAge);
    if (currentAge !== "") {
      if (isNaN(age)) errs.currentAge = "Please enter a valid age";
      else if (age < 0 || age > 40) errs.currentAge = "Age must be between 0 and 40 years";
    }

    const marAge = parseInt(marriageAge);
    if (marriageAge !== "") {
      if (isNaN(marAge)) errs.marriageAge = "Please enter a valid age";
      else if (marAge < 0 || marAge > 40) errs.marriageAge = "Age must be between 0 and 40 years";
      else if (!isNaN(age) && marAge <= age) errs.marriageAge = "Marriage age must be greater than current age";
    }

    const cost = parseFloat(estimatedExpenditure);
    if (estimatedExpenditure !== "") {
      if (isNaN(cost)) errs.estimatedExpenditure = "Please enter a valid amount";
      else if (cost < 10000 || cost > 100000000) errs.estimatedExpenditure = "Amount must be between ₹10,000 and ₹10 Crores";
    }

    const inf = parseFloat(inflationRate);
    if (inflationRate !== "") {
      if (isNaN(inf)) errs.inflationRate = "Please enter a valid rate";
      else if (inf < 0 || inf > 30) errs.inflationRate = "Inflation rate must be between 0% and 30%";
    }

    const saved = parseFloat(amountSaved);
    if (amountSaved !== "") {
      if (isNaN(saved)) errs.amountSaved = "Please enter a valid amount";
      else if (saved < 0 || saved > 100000000) errs.amountSaved = "Amount must be between ₹0 and ₹10 Crores";
    }

    const ret = parseFloat(expectedReturn);
    if (expectedReturn !== "") {
      if (isNaN(ret)) errs.expectedReturn = "Please enter a valid rate";
      else if (ret < 0 || ret > 30) errs.expectedReturn = "Rate of return must be between 0% and 30%";
    }

    return errs;
  }, [currentAge, marriageAge, estimatedExpenditure, inflationRate, amountSaved, expectedReturn]);

  const calculationResults = useMemo<MarriagePlanResult | null>(() => {
    if (Object.keys(errors).length > 0) return null;
    if (!currentAge || !marriageAge || !estimatedExpenditure || !inflationRate || !expectedReturn) return null;

    const age = parseInt(currentAge);
    const marAge = parseInt(marriageAge);
    const cost = parseFloat(estimatedExpenditure);
    const inf = parseFloat(inflationRate);
    const saved = amountSaved ? parseFloat(amountSaved) : 0;
    const ret = parseFloat(expectedReturn);

    return calculateMarriagePlan(age, marAge, cost, inf, saved, ret);
  }, [currentAge, marriageAge, estimatedExpenditure, inflationRate, amountSaved, expectedReturn, errors]);

  const renderResults = () => {
    if (!calculationResults) return null;
    const { futureCostOfMarriage, sipInvestment, lumpSumInvestment, yearsUntilMarriage } = calculationResults;

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-3.5 bg-stone-50 rounded-2xl border border-stone-200/70 text-center">
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Cost in {yearsUntilMarriage} Years</span>
            <span className="text-base sm:text-lg font-bold text-stone-900 tabular-nums">
              {formatLargeNumber(futureCostOfMarriage)}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 border-t sm:border-t-0 sm:border-l border-stone-200/60">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Monthly SIP Needed</span>
            <span className="text-base sm:text-lg font-bold text-emerald-800 tabular-nums">
              {formatLargeNumber(sipInvestment)}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 border-t sm:border-t-0 sm:border-l border-stone-200/60">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">One-time Lump Sum</span>
            <span className="text-base sm:text-lg font-bold text-stone-900 tabular-nums">
              {formatLargeNumber(lumpSumInvestment)}
            </span>
          </div>
        </div>

        {sipInvestment > 0 ? (
          <div className="bg-stone-50/90 p-3.5 sm:p-4 rounded-xl border border-stone-200/80 text-left">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
              <p className="text-[13.5px] sm:text-sm text-stone-700 leading-relaxed">
                Invest <span className="font-bold text-emerald-800">{formatLargeNumber(sipInvestment)}</span>/month for <span className="font-semibold text-stone-900">{yearsUntilMarriage} years</span>, or <span className="font-semibold text-stone-900">{formatLargeNumber(lumpSumInvestment)}</span> once today.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-stone-50/90 p-3.5 sm:p-4 rounded-xl border border-stone-200/80 text-left">
            <p className="text-[13.5px] sm:text-sm text-emerald-900 font-medium leading-relaxed">
              Your existing savings already cover this goal.
            </p>
          </div>
        )}
      </div>
    );
  };

  const handleShare = () => {
    if (!calculationResults) return;
    const { futureCostOfMarriage, sipInvestment, lumpSumInvestment, yearsUntilMarriage } = calculationResults;

    const shareText = `Child Marriage Plan:
Cost in ${yearsUntilMarriage} yrs: ${formatLargeNumber(futureCostOfMarriage)}
Monthly SIP: ${formatLargeNumber(sipInvestment)} | Lump Sum: ${formatLargeNumber(lumpSumInvestment)}`;

    window.open(getWhatsAppUrl(shareText), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white/95 rounded-2xl sm:rounded-3xl border border-stone-200/80 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all duration-200 overflow-hidden text-left">
      <div className="py-3.5 px-5 sm:py-4 sm:px-6 border-b border-stone-100 bg-stone-50/50 flex flex-row items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-white text-emerald-800 border border-stone-200/70 shadow-2xs flex items-center justify-center shrink-0">
          <HeartHandshake className="h-[18px] w-[18px]" />
        </div>
        <div>
          <h3 className="text-[17px] sm:text-xl font-serif font-semibold text-stone-900 tracking-[-0.015em] leading-tight">
            Child Marriage Planner
          </h3>
          <p className="text-xs sm:text-[13px] text-stone-500 mt-0.5 leading-snug">
            Estimate future wedding costs and how much to save.
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="childMarriageCurrentAge" className="text-[13px] sm:text-sm font-medium text-stone-700">Current Age</Label>
              <FormattedInput
                id="childMarriageCurrentAge"
                inputMode="numeric"
                value={currentAge}
                onFormattedChange={setCurrentAge}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 5"
              />
              {errors.currentAge && <p className="text-red-500 text-xs">{errors.currentAge}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="childMarriageMarriageAge" className="text-[13px] sm:text-sm font-medium text-stone-700">Marriage Age</Label>
              <FormattedInput
                id="childMarriageMarriageAge"
                inputMode="numeric"
                value={marriageAge}
                onFormattedChange={setMarriageAge}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 25"
              />
              {errors.marriageAge && <p className="text-red-500 text-xs">{errors.marriageAge}</p>}
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="childMarriageEstimatedExpenditure" className="text-[13px] sm:text-sm font-medium text-stone-700">Estimated Cost Today (₹)</Label>
            <FormattedInput
              id="childMarriageEstimatedExpenditure"
              inputMode="numeric"
              value={estimatedExpenditure}
              onFormattedChange={setEstimatedExpenditure}
              className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
              placeholder="e.g., 1500000"
            />
            {errors.estimatedExpenditure && <p className="text-red-500 text-xs">{errors.estimatedExpenditure}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="childMarriageInflationRate" className="text-[13px] sm:text-sm font-medium text-stone-700">Inflation (% p.a.)</Label>
              <FormattedInput
                id="childMarriageInflationRate"
                inputMode="decimal"
                value={inflationRate}
                onFormattedChange={setInflationRate}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 6"
              />
              {errors.inflationRate && <p className="text-red-500 text-xs">{errors.inflationRate}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="childMarriageExpectedReturn" className="text-[13px] sm:text-sm font-medium text-stone-700">Return (% p.a.)</Label>
              <FormattedInput
                id="childMarriageExpectedReturn"
                inputMode="decimal"
                value={expectedReturn}
                onFormattedChange={setExpectedReturn}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 12"
              />
              {errors.expectedReturn && <p className="text-red-500 text-xs">{errors.expectedReturn}</p>}
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="childMarriageAmountSaved" className="text-[13px] sm:text-sm font-medium text-stone-700">Already Saved (₹, Optional)</Label>
            <FormattedInput
              id="childMarriageAmountSaved"
              inputMode="numeric"
              value={amountSaved}
              onFormattedChange={setAmountSaved}
              className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
              placeholder="e.g., 200000"
            />
            {errors.amountSaved && <p className="text-red-500 text-xs">{errors.amountSaved}</p>}
          </div>

          {calculationResults && (
            <div className="pt-4 border-t border-stone-100 space-y-3">
              {renderResults()}

              <Button
                onClick={handleShare}
                className="group w-full py-2 h-10 bg-white hover:bg-emerald-700 active:scale-[0.99] text-stone-700 hover:text-white border border-stone-200/90 hover:border-emerald-700 rounded-full font-semibold text-sm tracking-wide transition-all shadow-2xs hover:shadow-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700 group-hover:text-white transition-colors" />
                Share on WhatsApp
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}