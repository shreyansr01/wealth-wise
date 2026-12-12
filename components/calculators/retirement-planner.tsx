"use client";

import { useState, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { FormattedInput } from "@/components/ui/formatted-input";
import { Button } from "@/components/ui/button";
import { formatLargeNumber } from "@/lib/number-formatting";
import { calculateRetirementPlan, RetirementPlanResult } from "@/lib/calculators";
import { getWhatsAppUrl } from "@/lib/site-config";
import { Umbrella, MessageCircle, CheckCircle } from "lucide-react";

export default function RetirementPlanner() {
  const [currentAge, setCurrentAge] = useState("30");
  const [retirementAge, setRetirementAge] = useState("60");
  const [lifeExpectancy, setLifeExpectancy] = useState("85");
  const [monthlyExpenses, setMonthlyExpenses] = useState("50000");
  const [inflationRate, setInflationRate] = useState("6");
  const [expectedReturn, setExpectedReturn] = useState("10");

  // Validation checks
  const errors = useMemo(() => {
    const errs: Record<string, string> = {};

    const current = parseInt(currentAge);
    if (currentAge !== "") {
      if (isNaN(current)) errs.currentAge = "Enter a valid age";
      else if (current < 15 || current > 99) errs.currentAge = "Current age must be between 15 and 99 years";
    }

    const retirement = parseInt(retirementAge);
    if (retirementAge !== "") {
      if (isNaN(retirement)) errs.retirementAge = "Enter a valid age";
      else if (retirement < 15 || retirement > 100) errs.retirementAge = "Retirement age must be between 15 and 100 years";
      else if (!isNaN(current) && retirement <= current) errs.retirementAge = "Retirement age must be greater than current age";
    }

    const expectancy = parseInt(lifeExpectancy);
    if (lifeExpectancy !== "") {
      if (isNaN(expectancy)) errs.lifeExpectancy = "Enter a valid life expectancy";
      else if (expectancy < 15 || expectancy > 120) errs.lifeExpectancy = "Life expectancy must be between 15 and 120 years";
      else if (!isNaN(retirement) && expectancy <= retirement) errs.lifeExpectancy = "Life expectancy must be greater than retirement age";
    }

    const expenses = parseFloat(monthlyExpenses);
    if (monthlyExpenses !== "") {
      if (isNaN(expenses)) errs.monthlyExpenses = "Enter a valid amount";
      else if (expenses < 100 || expenses > 5000000) errs.monthlyExpenses = "Expenses should be between ₹100 and ₹50 Lakhs";
    }

    const inf = parseFloat(inflationRate);
    if (inflationRate !== "") {
      if (isNaN(inf)) errs.inflationRate = "Enter a valid rate";
      else if (inf < 0 || inf > 30) errs.inflationRate = "Inflation rate between 0% and 30%";
    }

    const ret = parseFloat(expectedReturn);
    if (expectedReturn !== "") {
      if (isNaN(ret)) errs.expectedReturn = "Enter a valid rate";
      else if (ret < 0 || ret > 30) errs.expectedReturn = "Rate of return between 0% and 30%";
    }

    return errs;
  }, [currentAge, retirementAge, lifeExpectancy, monthlyExpenses, inflationRate, expectedReturn]);

  const calculationResults = useMemo<RetirementPlanResult | null>(() => {
    if (Object.keys(errors).length > 0) return null;
    if (!currentAge || !retirementAge || !lifeExpectancy || !monthlyExpenses || !inflationRate || !expectedReturn) return null;

    const current = parseInt(currentAge);
    const retirement = parseInt(retirementAge);
    const expectancy = parseInt(lifeExpectancy);
    const expenses = parseFloat(monthlyExpenses);
    const inf = parseFloat(inflationRate);
    const ret = parseFloat(expectedReturn);

    return calculateRetirementPlan(current, retirement, expectancy, expenses, inf, ret);
  }, [currentAge, retirementAge, lifeExpectancy, monthlyExpenses, inflationRate, expectedReturn, errors]);

  const renderResults = () => {
    if (!calculationResults) return null;
    const { retirementCorpus, monthlySavingsRequired, yearsUntilRetirement, futureMonthlyExpenses } = calculationResults;

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-3.5 bg-stone-50 rounded-2xl border border-stone-200/70 text-center">
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Years to Retire</span>
            <span className="text-base sm:text-lg font-bold text-stone-900 tabular-nums">{yearsUntilRetirement} Years</span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 border-t sm:border-t-0 sm:border-l border-stone-200/60">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Target Corpus Needed</span>
            <span className="text-base sm:text-lg font-bold text-stone-900 tabular-nums">{formatLargeNumber(retirementCorpus)}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 border-t sm:border-t-0 sm:border-l border-stone-200/60">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Required Monthly SIP</span>
            <span className="text-base sm:text-lg font-bold text-emerald-800 tabular-nums">{formatLargeNumber(monthlySavingsRequired)}</span>
          </div>
        </div>

        <div className="bg-stone-50/90 p-3.5 sm:p-4 rounded-xl border border-stone-200/80 text-left">
          <div className="flex items-start gap-2.5 sm:gap-3">
            <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
            <p className="text-[13.5px] sm:text-sm text-stone-700 leading-relaxed">
              For <span className="font-semibold text-stone-900">{formatLargeNumber(futureMonthlyExpenses)}/month</span> in retirement, invest <span className="font-bold text-emerald-800">{formatLargeNumber(monthlySavingsRequired)}/month</span> until age {retirementAge}.
            </p>
          </div>
        </div>
      </div>
    );
  };

  const handleShare = () => {
    if (!calculationResults) return;
    const { retirementCorpus, monthlySavingsRequired, yearsUntilRetirement, futureMonthlyExpenses } = calculationResults;

    const shareText = `Retirement Plan:
Target Corpus: ${formatLargeNumber(retirementCorpus)}
Required Monthly SIP: ${formatLargeNumber(monthlySavingsRequired)}
Years to Retire: ${yearsUntilRetirement} yrs | Projected Expense: ${formatLargeNumber(futureMonthlyExpenses)}/mo`;

    window.open(getWhatsAppUrl(shareText), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white/95 rounded-2xl sm:rounded-3xl border border-stone-200/80 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all duration-200 overflow-hidden text-left">
      <div className="py-3.5 px-5 sm:py-4 sm:px-6 border-b border-stone-100 bg-stone-50/50 flex flex-row items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-white text-emerald-800 border border-stone-200/70 shadow-2xs flex items-center justify-center shrink-0">
          <Umbrella className="h-[18px] w-[18px]" />
        </div>
        <div>
          <h3 className="text-[17px] sm:text-xl font-serif font-semibold text-stone-900 tracking-[-0.015em] leading-tight">
            Retirement Income Planner
          </h3>
          <p className="text-xs sm:text-[13px] text-stone-500 mt-0.5 leading-snug">
            Find the corpus and monthly SIP needed for retirement.
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="retirementPlannerCurrentAge" className="text-xs sm:text-[13px] font-medium text-stone-700 truncate block">Current Age</Label>
              <FormattedInput
                id="retirementPlannerCurrentAge"
                inputMode="numeric"
                value={currentAge}
                onFormattedChange={setCurrentAge}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 30"
              />
              {errors.currentAge && <p className="text-red-500 text-xs">{errors.currentAge}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="retirementPlannerRetirementAge" className="text-xs sm:text-[13px] font-medium text-stone-700 truncate block">Retirement Age</Label>
              <FormattedInput
                id="retirementPlannerRetirementAge"
                inputMode="numeric"
                value={retirementAge}
                onFormattedChange={setRetirementAge}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 60"
              />
              {errors.retirementAge && <p className="text-red-500 text-xs">{errors.retirementAge}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="retirementPlannerLifeExpectancy" className="text-xs sm:text-[13px] font-medium text-stone-700 truncate block">Life Expectancy</Label>
              <FormattedInput
                id="retirementPlannerLifeExpectancy"
                inputMode="numeric"
                value={lifeExpectancy}
                onFormattedChange={setLifeExpectancy}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 85"
              />
              {errors.lifeExpectancy && <p className="text-red-500 text-xs">{errors.lifeExpectancy}</p>}
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="retirementPlannerMonthlyExpenses" className="text-[13px] sm:text-sm font-medium text-stone-700">Monthly Expenses Today (₹)</Label>
            <FormattedInput
              id="retirementPlannerMonthlyExpenses"
              inputMode="numeric"
              value={monthlyExpenses}
              onFormattedChange={setMonthlyExpenses}
              className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
              placeholder="e.g., 50000"
            />
            {errors.monthlyExpenses && <p className="text-red-500 text-xs">{errors.monthlyExpenses}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="retirementPlannerInflationRate" className="text-[13px] sm:text-sm font-medium text-stone-700">Inflation (% p.a.)</Label>
              <FormattedInput
                id="retirementPlannerInflationRate"
                inputMode="decimal"
                value={inflationRate}
                onFormattedChange={setInflationRate}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 6"
              />
              {errors.inflationRate && <p className="text-red-500 text-xs">{errors.inflationRate}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="retirementPlannerExpectedReturn" className="text-[13px] sm:text-sm font-medium text-stone-700">Return (% p.a.)</Label>
              <FormattedInput
                id="retirementPlannerExpectedReturn"
                inputMode="decimal"
                value={expectedReturn}
                onFormattedChange={setExpectedReturn}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 10"
              />
              {errors.expectedReturn && <p className="text-red-500 text-xs">{errors.expectedReturn}</p>}
            </div>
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