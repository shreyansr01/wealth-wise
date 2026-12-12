"use client";

import { useState, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { FormattedInput } from "@/components/ui/formatted-input";
import { Button } from "@/components/ui/button";
import { formatLargeNumber } from "@/lib/number-formatting";
import { calculateEducationPlan, calculateEducationSipSwp, type EducationSipSwpResult } from "@/lib/calculators";
import { getWhatsAppUrl } from "@/lib/site-config";
import { CheckCircle, Calendar, CircleDollarSign, Info, MessageCircle, Clock } from "lucide-react";

interface SipCalculationResults {
  projectedCost: number;
  monthlyInvestment: number;
  yearsUntilEducation: number;
}

export function ChildEducationCalculatorCard({ calculatorType }: { calculatorType: string }) {
  // SIP states (pre-filled with realistic defaults for instant results)
  const [childAge, setChildAge] = useState("5");
  const [educationStartAge, setEducationStartAge] = useState("18");
  const [presentCost, setPresentCost] = useState("1200000");
  const [inflationRate, setInflationRate] = useState("8");
  const [amountSaved, setAmountSaved] = useState("");
  const [expectedReturn, setExpectedReturn] = useState("12");

  // SIP+SWP states
  const [monthlySavings, setMonthlySavings] = useState("5000");
  const [paymentDuration, setPaymentDuration] = useState<"10" | "15">("10");

  // Validation checks
  const errors = useMemo(() => {
    const errs: Record<string, string> = {};

    if (calculatorType === "sip") {
      const age = parseInt(childAge);
      if (childAge !== "") {
        if (isNaN(age)) errs.childAge = "Enter a valid age";
        else if (age < 0 || age > 30) errs.childAge = "Age must be between 0 and 30 years";
      }

      const startAge = parseInt(educationStartAge);
      if (educationStartAge !== "") {
        if (isNaN(startAge)) errs.educationStartAge = "Enter a valid age";
        else if (startAge < 10 || startAge > 35) errs.educationStartAge = "Age must be between 10 and 35 years";
        else if (!isNaN(age) && startAge <= age) errs.educationStartAge = "Must be greater than current age";
      }

      const cost = parseFloat(presentCost);
      if (presentCost !== "") {
        if (isNaN(cost)) errs.presentCost = "Enter a valid amount";
        else if (cost < 10000 || cost > 100000000) errs.presentCost = "Amount between ₹10,000 and ₹10 Crores";
      }

      const inf = parseFloat(inflationRate);
      if (inflationRate !== "") {
        if (isNaN(inf)) errs.inflationRate = "Enter a valid rate";
        else if (inf < 0 || inf > 30) errs.inflationRate = "Inflation between 0% and 30%";
      }

      const saved = parseFloat(amountSaved);
      if (amountSaved !== "") {
        if (isNaN(saved)) errs.amountSaved = "Enter a valid amount";
        else if (saved < 0 || saved > 100000000) errs.amountSaved = "Amount between ₹0 and ₹10 Crores";
      }

      const ret = parseFloat(expectedReturn);
      if (expectedReturn !== "") {
        if (isNaN(ret)) errs.expectedReturn = "Enter a valid rate";
        else if (ret < 0 || ret > 30) errs.expectedReturn = "Rate between 0% and 30%";
      }
    } else if (calculatorType === "sip-swp") {
      const savings = parseFloat(monthlySavings);
      if (monthlySavings !== "") {
        if (isNaN(savings)) errs.monthlySavings = "Enter a valid amount";
        else if (savings < 500 || savings > 5000000) errs.monthlySavings = "Savings between ₹500 and ₹50 Lakhs";
      }
    }

    return errs;
  }, [calculatorType, childAge, educationStartAge, presentCost, inflationRate, amountSaved, expectedReturn, monthlySavings]);

  const sipCalculationResults = useMemo<SipCalculationResults | null>(() => {
    if (calculatorType !== "sip") return null;
    if (Object.keys(errors).length > 0) return null;
    if (!childAge || !educationStartAge || !presentCost || !inflationRate || !expectedReturn) return null;

    const age = parseInt(childAge);
    const startAge = parseInt(educationStartAge);
    const cost = parseFloat(presentCost);
    const inf = parseFloat(inflationRate);
    const saved = amountSaved ? parseFloat(amountSaved) : 0;
    const ret = parseFloat(expectedReturn);
    const yearsUntilEducation = Math.max(1, startAge - age);

    const result = calculateEducationPlan(cost, inf, yearsUntilEducation, saved, ret);
    return {
      projectedCost: result.projectedCost,
      monthlyInvestment: result.monthlyInvestment,
      yearsUntilEducation: result.yearsUntilEducation,
    };
  }, [calculatorType, childAge, educationStartAge, presentCost, inflationRate, amountSaved, expectedReturn, errors]);

  const sipSwpCalculationResults = useMemo<EducationSipSwpResult | null>(() => {
    if (calculatorType !== "sip-swp") return null;
    if (Object.keys(errors).length > 0) return null;
    if (!monthlySavings) return null;

    const savings = parseFloat(monthlySavings);
    const duration = parseInt(paymentDuration);

    return calculateEducationSipSwp(savings, duration);
  }, [calculatorType, monthlySavings, paymentDuration, errors]);

  const handleShareSip = () => {
    if (!sipCalculationResults) return;
    const { projectedCost, monthlyInvestment, yearsUntilEducation } = sipCalculationResults;

    const shareText = `Child Education Plan:
Cost in ${yearsUntilEducation} yrs: ${formatLargeNumber(projectedCost)}
Required Monthly SIP: ${formatLargeNumber(monthlyInvestment)}`;

    window.open(getWhatsAppUrl(shareText), "_blank", "noopener,noreferrer");
  };

  const handleShareSipSwp = () => {
    if (!sipSwpCalculationResults) return;
    const { yearlyAmount, careerFund, educationYears } = sipSwpCalculationResults;

    const shareTextContent = `Child Education (SIP + SWP):
Yearly Payout: ${formatLargeNumber(yearlyAmount)}/yr (${educationYears} yrs)
Career Fund: ${formatLargeNumber(careerFund)}`;

    window.open(getWhatsAppUrl(shareTextContent), "_blank", "noopener,noreferrer");
  };

  const renderSipResults = () => {
    if (!sipCalculationResults) return null;
    const { monthlyInvestment, yearsUntilEducation, projectedCost } = sipCalculationResults;

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2 sm:gap-3 p-3 sm:p-3.5 bg-stone-50 rounded-2xl border border-stone-200/70 text-center">
          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Projected Cost</span>
            <span className="text-lg sm:text-xl font-bold text-stone-900 font-sans tabular-nums">
              {formatLargeNumber(projectedCost)}
            </span>
            <span className="text-[11px] sm:text-xs text-stone-500 mt-0.5">In {yearsUntilEducation} years</span>
          </div>

          <div className="flex flex-col items-center justify-center p-1.5 sm:p-2 border-l border-stone-200/60">
            <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider mb-1">Monthly SIP Needed</span>
            <span className="text-lg sm:text-xl font-bold text-emerald-800 font-sans tabular-nums">
              {formatLargeNumber(monthlyInvestment)}
            </span>
            <span className="text-[11px] sm:text-xs text-emerald-700/80 mt-0.5">To reach goal</span>
          </div>
        </div>

        {monthlyInvestment > 0 ? (
          <div className="bg-stone-50/90 p-3.5 sm:p-4 rounded-xl border border-stone-200/80 text-left">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-700 flex-shrink-0 mt-0.5" />
              <p className="text-[13.5px] sm:text-sm text-stone-700 leading-relaxed">
                Invest <span className="font-bold text-emerald-800">{formatLargeNumber(monthlyInvestment)}</span>/month for <span className="font-semibold text-stone-900">{yearsUntilEducation} years</span> to cover higher education.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-stone-50/90 p-3.5 sm:p-4 rounded-xl border border-stone-200/80 text-left">
            <p className="text-[13.5px] sm:text-sm text-emerald-900 font-medium leading-relaxed">
              Your existing savings already cover this education goal.
            </p>
          </div>
        )}
      </div>
    );
  };

  const renderSipSwpResults = () => {
    if (!sipSwpCalculationResults) return null;
    const { yearlyAmount, careerFund, startYear, educationYears, finalYear } = sipSwpCalculationResults;

    return (
      <div className="space-y-3">
        <div className="space-y-2">
          {[...Array(educationYears)].map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200/60">
              <div className="flex items-center gap-2.5 text-stone-700 text-[13px] sm:text-sm font-medium">
                <Calendar className="h-4 w-4 text-stone-500" />
                <span>Age {startYear + i} Payout</span>
              </div>
              <span className="font-bold text-stone-900 text-sm sm:text-base tabular-nums">{formatLargeNumber(yearlyAmount)}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between p-3.5 bg-stone-50/90 rounded-xl border border-stone-200/80">
          <div className="flex items-center gap-2.5 text-stone-800 text-[13px] sm:text-sm font-medium">
            <CircleDollarSign className="h-4 w-4 text-emerald-700" />
            <span>Career Fund (at age {finalYear})</span>
          </div>
          <span className="font-bold text-emerald-800 text-base sm:text-lg tabular-nums">{formatLargeNumber(careerFund)}</span>
        </div>

        <div className="p-3 bg-stone-50/70 rounded-xl border border-stone-200/50 flex items-start gap-2.5 text-xs text-stone-500 leading-relaxed">
          <Info className="h-4 w-4 text-stone-400 flex-shrink-0 mt-0.5" />
          <span>Assumes 12% p.a. during the SIP phase and 8% p.a. across 4 years of college withdrawals.</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5 w-full text-left">
      {calculatorType === "sip" && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="childAge" className="text-[13px] sm:text-sm font-medium text-stone-700">Current Age</Label>
              <FormattedInput
                id="childAge"
                inputMode="numeric"
                value={childAge}
                onFormattedChange={setChildAge}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 5"
              />
              {errors.childAge && <p className="text-red-500 text-xs">{errors.childAge}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="educationStartAge" className="text-[13px] sm:text-sm font-medium text-stone-700">College Age</Label>
              <FormattedInput
                id="educationStartAge"
                inputMode="numeric"
                value={educationStartAge}
                onFormattedChange={setEducationStartAge}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 18"
              />
              {errors.educationStartAge && <p className="text-red-500 text-xs">{errors.educationStartAge}</p>}
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="presentCost" className="text-[13px] sm:text-sm font-medium text-stone-700">Cost of Degree Today (₹)</Label>
            <FormattedInput
              id="presentCost"
              inputMode="numeric"
              value={presentCost}
              onFormattedChange={setPresentCost}
              className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
              placeholder="e.g., 1200000"
            />
            {errors.presentCost && <p className="text-red-500 text-xs">{errors.presentCost}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="inflationRate" className="text-[13px] sm:text-sm font-medium text-stone-700">Inflation (% p.a.)</Label>
              <FormattedInput
                id="inflationRate"
                inputMode="decimal"
                value={inflationRate}
                onFormattedChange={setInflationRate}
                className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
                placeholder="e.g., 8"
              />
              {errors.inflationRate && <p className="text-red-500 text-xs">{errors.inflationRate}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="expectedReturn" className="text-[13px] sm:text-sm font-medium text-stone-700">Return (% p.a.)</Label>
              <FormattedInput
                id="expectedReturn"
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
            <Label htmlFor="amountSaved" className="text-[13px] sm:text-sm font-medium text-stone-700">Already Saved (₹, Optional)</Label>
            <FormattedInput
              id="amountSaved"
              inputMode="numeric"
              value={amountSaved}
              onFormattedChange={setAmountSaved}
              className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
              placeholder="e.g., 100000"
            />
            {errors.amountSaved && <p className="text-red-500 text-xs">{errors.amountSaved}</p>}
          </div>

          {sipCalculationResults && (
            <div className="pt-4 border-t border-stone-100 space-y-3">
              {renderSipResults()}

              <Button
                onClick={handleShareSip}
                className="group w-full py-2 h-10 bg-white hover:bg-emerald-700 active:scale-[0.99] text-stone-700 hover:text-white border border-stone-200/90 hover:border-emerald-700 rounded-full font-semibold text-sm tracking-wide transition-all shadow-2xs hover:shadow-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700 group-hover:text-white transition-colors" />
                Share on WhatsApp
              </Button>
            </div>
          )}
        </>
      )}

      {calculatorType === "sip-swp" && (
        <>
          <div className="space-y-1">
            <Label htmlFor="monthlySavings" className="text-[13px] sm:text-sm font-medium text-stone-700">Monthly SIP (₹)</Label>
            <FormattedInput
              id="monthlySavings"
              inputMode="numeric"
              value={monthlySavings}
              onFormattedChange={setMonthlySavings}
              className="rounded-xl border-stone-200/90 bg-stone-50 font-medium text-stone-900 text-base sm:text-sm py-1.5 h-9 sm:h-10"
              placeholder="e.g., 5000"
            />
            {errors.monthlySavings && <p className="text-red-500 text-xs">{errors.monthlySavings}</p>}
          </div>

          <div className="space-y-1">
            <Label className="text-[13px] sm:text-sm font-medium text-stone-700">SIP Duration</Label>
            <div className="flex p-1 bg-stone-100/90 border border-stone-200/70 rounded-full w-full gap-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setPaymentDuration("10")}
                className={`flex-1 py-1.5 px-3 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                  paymentDuration === "10"
                    ? "bg-white text-stone-900 font-semibold shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <Clock className="h-3.5 w-3.5 text-stone-500" />
                10 Years
              </button>
              <button
                type="button"
                onClick={() => setPaymentDuration("15")}
                className={`flex-1 py-1.5 px-3 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                  paymentDuration === "15"
                    ? "bg-white text-stone-900 font-semibold shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <Clock className="h-3.5 w-3.5 text-stone-500" />
                15 Years
              </button>
            </div>
          </div>

          {sipSwpCalculationResults && (
            <div className="pt-4 border-t border-stone-100 space-y-3">
              {renderSipSwpResults()}

              <Button
                onClick={handleShareSipSwp}
                className="group w-full py-2 h-10 bg-white hover:bg-emerald-700 active:scale-[0.99] text-stone-700 hover:text-white border border-stone-200/90 hover:border-emerald-700 rounded-full font-semibold text-sm tracking-wide transition-all shadow-2xs hover:shadow-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700 group-hover:text-white transition-colors" />
                Share on WhatsApp
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}