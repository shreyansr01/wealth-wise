"use client";

import { useState, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { FormattedInput } from "@/components/ui/formatted-input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { formatCompactCurrency, formatLargeNumber } from "@/lib/number-formatting";
import { calculateSIP, calculateLumpsum, calculateSWP, CalculationResult, SWPResult } from "@/lib/calculators";
import { getWhatsAppUrl } from "@/lib/site-config";
import { Repeat, IndianRupee, Banknote, MessageCircle } from "lucide-react";

function createPiecewiseSliderMapper(
  min: number,
  mid: number,
  max: number,
  lowStep: number,
  highStep: number
) {
  const toPos = (val: number): number => {
    if (val <= min) return 0;
    if (val >= max) return 100;
    if (val <= mid) return ((val - min) / (mid - min)) * 50;
    return 50 + ((val - mid) / (max - mid)) * 50;
  };
  const toVal = (pos: number): number => {
    if (pos <= 0) return min;
    if (pos >= 100) return max;
    if (pos <= 50) {
      return Math.round((min + (pos / 50) * (mid - min)) / lowStep) * lowStep;
    }
    return Math.round((mid + ((pos - 50) / 50) * (max - mid)) / highStep) * highStep;
  };
  return { toPos, toVal };
}

const sipSlider = createPiecewiseSliderMapper(500, 50000, 1000000, 500, 5000);
const lumpSlider = createPiecewiseSliderMapper(1000, 1000000, 10000000, 1000, 50000);
const swpInvSlider = createPiecewiseSliderMapper(10000, 1000000, 10000000, 10000, 50000);
const swpWdSlider = createPiecewiseSliderMapper(500, 25000, 250000, 500, 2500);

const sipValToPos = sipSlider.toPos;
const sipPosToVal = sipSlider.toVal;
const lumpValToPos = lumpSlider.toPos;
const lumpPosToVal = lumpSlider.toVal;
const swpInvValToPos = swpInvSlider.toPos;
const swpInvPosToVal = swpInvSlider.toVal;
const swpWdValToPos = swpWdSlider.toPos;
const swpWdPosToVal = swpWdSlider.toVal;

export function InvestmentCalculatorCard({
  investmentType,
  onInvestmentTypeChange,
}: {
  investmentType: string;
  onInvestmentTypeChange?: (type: string) => void;
}) {
  const [totalInvestment, setTotalInvestment] = useState("100000");
  const [investmentAmount, setInvestmentAmount] = useState("5000");
  const [withdrawalAmount, setWithdrawalAmount] = useState("5000");
  const [expectedReturnRate, setExpectedReturnRate] = useState("12");
  const [timePeriod, setTimePeriod] = useState("10");

  const errors = useMemo(() => {
    const errs: Record<string, string> = {};

    if (investmentType === "sip") {
      const amt = parseFloat(investmentAmount);
      if (investmentAmount !== "") {
        if (isNaN(amt)) errs.investmentAmount = "Enter a valid amount";
        else if (amt < 100 || amt > 10000000) errs.investmentAmount = "Amount between ₹100 and ₹1 Crore";
      }
    }

    if (investmentType === "lumpsum") {
      const tot = parseFloat(totalInvestment);
      if (totalInvestment !== "") {
        if (isNaN(tot)) errs.totalInvestment = "Enter a valid amount";
        else if (tot < 100 || tot > 100000000) errs.totalInvestment = "Amount between ₹100 and ₹10 Crores";
      }
    }

    if (investmentType === "swp") {
      const tot = parseFloat(totalInvestment);
      if (totalInvestment !== "") {
        if (isNaN(tot)) errs.totalInvestment = "Enter a valid amount";
        else if (tot < 1000 || tot > 100000000) errs.totalInvestment = "Amount between ₹1,000 and ₹10 Crores";
      }

      const wd = parseFloat(withdrawalAmount);
      if (withdrawalAmount !== "") {
        if (isNaN(wd)) errs.withdrawalAmount = "Enter a valid amount";
        else if (wd < 100 || wd > 10000000) errs.withdrawalAmount = "Withdrawal between ₹100 and ₹1 Crore";
        else if (!isNaN(tot) && wd > tot) errs.withdrawalAmount = "Withdrawal cannot exceed initial investment";
      }
    }

    const rate = parseFloat(expectedReturnRate);
    if (expectedReturnRate !== "") {
      if (isNaN(rate)) errs.expectedReturnRate = "Enter a valid rate";
      else if (rate < 0.1 || rate > 50) errs.expectedReturnRate = "Rate between 0.1% and 50%";
    }

    const yrs = parseInt(timePeriod);
    if (timePeriod !== "") {
      if (isNaN(yrs)) errs.timePeriod = "Enter a valid number of years";
      else if (yrs < 1 || yrs > 40) errs.timePeriod = "Period between 1 and 40 years";
    }

    return errs;
  }, [investmentType, investmentAmount, totalInvestment, withdrawalAmount, expectedReturnRate, timePeriod]);

  const calculatedResult: CalculationResult | SWPResult | null = useMemo(() => {
    if (Object.keys(errors).length > 0) return null;
    if (expectedReturnRate === "" || timePeriod === "") return null;
    if (investmentType === "sip" && investmentAmount === "") return null;
    if (investmentType === "lumpsum" && totalInvestment === "") return null;
    if (investmentType === "swp" && (totalInvestment === "" || withdrawalAmount === "")) return null;

    const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

    let principal = parseFloat(totalInvestment);
    if (isNaN(principal)) principal = 100000;
    principal = clamp(principal, 100, 100000000);

    let monthlyAmt = parseFloat(investmentAmount);
    if (isNaN(monthlyAmt)) monthlyAmt = 5000;
    monthlyAmt = clamp(monthlyAmt, 100, 10000000);

    let withdrawalAmt = parseFloat(withdrawalAmount);
    if (isNaN(withdrawalAmt)) withdrawalAmt = 5000;
    withdrawalAmt = clamp(withdrawalAmt, 100, Math.min(10000000, principal));

    let annualRate = parseFloat(expectedReturnRate);
    if (isNaN(annualRate)) annualRate = 12;
    annualRate = clamp(annualRate, 0.1, 50);

    let years = parseInt(timePeriod);
    if (isNaN(years)) years = 10;
    years = clamp(years, 1, 40);

    if (investmentType === "sip") return calculateSIP(monthlyAmt, annualRate, years);
    if (investmentType === "lumpsum") return calculateLumpsum(principal, annualRate, years);
    if (investmentType === "swp") return calculateSWP(principal, withdrawalAmt, annualRate, years);

    return null;
  }, [totalInvestment, investmentAmount, withdrawalAmount, expectedReturnRate, timePeriod, investmentType, errors]);

  const investedValue = Math.max(0, calculatedResult ? calculatedResult.totalInvested : 0);
  const gainsValue = Math.max(0, calculatedResult ? calculatedResult.wealthGained : 0);
  const secondaryChartValue = investmentType === "swp"
    ? Math.max(0, (calculatedResult as SWPResult)?.totalWithdrawn ?? 0)
    : gainsValue;
  const totalChartValue = investedValue + secondaryChartValue;

  const investedColor = "#a8a29e"; // Warm stone-400
  const gainsColor = "#047857"; // Deep jewel emerald-700
  const donutSize = 220;
  const r = 74;
  const strokeWidth = 28;
  const circumference = 2 * Math.PI * r;
  const growthMultiple = investedValue > 0
    ? ((calculatedResult as CalculationResult)?.futureValue ?? 0) / investedValue
    : 0;
  const formattedGrowthMultiple = growthMultiple >= 1000
    ? `${(growthMultiple / 1000).toFixed(1).replace(/\.0$/, "")}k×`
    : growthMultiple >= 100
      ? `${Math.round(growthMultiple)}×`
      : `${growthMultiple.toFixed(1)}×`;

  const handleShare = () => {
    if (!calculatedResult) return;

    let shareText = "";
    if (investmentType === "sip") {
      shareText = `SIP Return Projection:\nMonthly SIP: ${formatLargeNumber(Number(investmentAmount))}\nReturn: ${expectedReturnRate}% p.a. | Period: ${timePeriod} yrs\nTotal Value: ${formatLargeNumber((calculatedResult as CalculationResult).futureValue)}`;
    } else if (investmentType === "lumpsum") {
      shareText = `Lump Sum Return Projection:\nInvestment: ${formatLargeNumber(Number(totalInvestment))}\nReturn: ${expectedReturnRate}% p.a. | Period: ${timePeriod} yrs\nTotal Value: ${formatLargeNumber((calculatedResult as CalculationResult).futureValue)}`;
    } else {
      shareText = `SWP Cash Flow Projection:\nInitial Corpus: ${formatLargeNumber(Number(totalInvestment))}\nMonthly Withdrawal: ${formatLargeNumber(Number(withdrawalAmount))}\nReturn: ${expectedReturnRate}% p.a. | Period: ${timePeriod} yrs\nFinal Balance: ${formatLargeNumber((calculatedResult as SWPResult).finalBalance)}`;
    }

    window.open(getWhatsAppUrl(shareText), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full bg-white/95 rounded-2xl sm:rounded-3xl border border-stone-200/80 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all duration-200 overflow-hidden text-left">
      <div className="py-3.5 px-5 sm:py-4 sm:px-6 border-b border-stone-100 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white text-emerald-800 border border-stone-200/70 shadow-2xs flex items-center justify-center shrink-0">
            {investmentType === "sip" && <Repeat className="h-[18px] w-[18px]" />}
            {investmentType === "lumpsum" && <IndianRupee className="h-[18px] w-[18px]" />}
            {investmentType === "swp" && <Banknote className="h-[18px] w-[18px]" />}
          </div>
          <div>
            <h3 className="text-[17px] sm:text-xl font-serif font-semibold text-stone-900 tracking-[-0.015em] leading-tight">
              {investmentType === "sip" && "SIP Return Planner"}
              {investmentType === "lumpsum" && "Lump Sum Return Planner"}
              {investmentType === "swp" && "SWP Cash Flow Planner"}
            </h3>
            <p className="text-xs sm:text-[13px] text-stone-500 mt-0.5 leading-snug">
              {investmentType === "sip" && "See how monthly SIPs grow over time."}
              {investmentType === "lumpsum" && "Project growth on a one-time investment."}
              {investmentType === "swp" && "Estimate monthly payouts and remaining corpus."}
            </p>
          </div>
        </div>

        {onInvestmentTypeChange && (
          <div className="grid w-full grid-cols-3 sm:inline-flex sm:w-auto p-1 bg-stone-100/90 rounded-full border border-stone-200/70 gap-1 shrink-0">
            {[
              { id: "sip", label: "SIP" },
              { id: "lumpsum", label: "Lump Sum" },
              { id: "swp", label: "SWP" },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => onInvestmentTypeChange(mode.id)}
                className={`px-3 py-1 text-xs rounded-full font-medium transition-all text-center ${
                  investmentType === mode.id
                    ? "bg-white text-stone-900 shadow-2xs font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 sm:p-6">
        <div className="space-y-4 sm:space-y-5">
          {investmentType === "sip" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                <Label htmlFor="investmentAmount" className="text-[13px] sm:text-sm font-medium text-stone-700">Monthly SIP (₹)</Label>
                <FormattedInput
                  id="investmentAmount"
                  inputMode="numeric"
                  value={investmentAmount}
                  onFormattedChange={setInvestmentAmount}
                  className="w-32 sm:w-44 text-right rounded-xl border-stone-200/90 bg-stone-50 font-semibold text-stone-900 text-base sm:text-sm py-1.5 h-9"
                />
              </div>
              {errors.investmentAmount && (
                <p className="text-red-500 text-xs">{errors.investmentAmount}</p>
              )}
              <Slider value={[sipValToPos(Number(investmentAmount) || 0)]} onValueChange={([v]) => setInvestmentAmount(String(sipPosToVal(v)))} min={0} max={100} step={1} className="w-full pt-1" />
            </div>
          )}

          {investmentType === "lumpsum" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                <Label htmlFor="totalInvestment" className="text-[13px] sm:text-sm font-medium text-stone-700">Investment Amount (₹)</Label>
                <FormattedInput
                  id="totalInvestment"
                  inputMode="numeric"
                  value={totalInvestment}
                  onFormattedChange={setTotalInvestment}
                  className="w-32 sm:w-44 text-right rounded-xl border-stone-200/90 bg-stone-50 font-semibold text-stone-900 text-base sm:text-sm py-1.5 h-9"
                />
              </div>
              {errors.totalInvestment && (
                <p className="text-red-500 text-xs">{errors.totalInvestment}</p>
              )}
              <Slider value={[lumpValToPos(Number(totalInvestment) || 0)]} onValueChange={([v]) => setTotalInvestment(String(lumpPosToVal(v)))} min={0} max={100} step={1} className="w-full pt-1" />
            </div>
          )}

          {investmentType === "swp" && (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <Label htmlFor="totalInvestment" className="text-[13px] sm:text-sm font-medium text-stone-700">Initial Corpus (₹)</Label>
                  <FormattedInput
                    id="totalInvestment"
                    inputMode="numeric"
                    value={totalInvestment}
                    onFormattedChange={setTotalInvestment}
                    className="w-32 sm:w-44 text-right rounded-xl border-stone-200/90 bg-stone-50 font-semibold text-stone-900 text-base sm:text-sm py-1.5 h-9"
                  />
                </div>
                {errors.totalInvestment && (
                  <p className="text-red-500 text-xs">{errors.totalInvestment}</p>
                )}
                <Slider value={[swpInvValToPos(Number(totalInvestment) || 0)]} onValueChange={([v]) => setTotalInvestment(String(swpInvPosToVal(v)))} min={0} max={100} step={1} className="w-full pt-1" />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <Label htmlFor="withdrawalAmount" className="text-[13px] sm:text-sm font-medium text-stone-700">Monthly Withdrawal (₹)</Label>
                  <FormattedInput
                    id="withdrawalAmount"
                    inputMode="numeric"
                    value={withdrawalAmount}
                    onFormattedChange={setWithdrawalAmount}
                    className="w-32 sm:w-44 text-right rounded-xl border-stone-200/90 bg-stone-50 font-semibold text-stone-900 text-base sm:text-sm py-1.5 h-9"
                  />
                </div>
                {errors.withdrawalAmount && (
                  <p className="text-red-500 text-xs">{errors.withdrawalAmount}</p>
                )}
                <Slider value={[swpWdValToPos(Number(withdrawalAmount) || 0)]} onValueChange={([v]) => setWithdrawalAmount(String(swpWdPosToVal(v)))} min={0} max={100} step={1} className="w-full pt-1" />
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <Label htmlFor="expectedReturnRate" className="text-[13px] sm:text-sm font-medium text-stone-700">Return (% p.a.)</Label>
              <Input
                id="expectedReturnRate"
                inputMode="decimal"
                value={expectedReturnRate}
                onChange={(e) => setExpectedReturnRate(e.target.value)}
                className="w-20 sm:w-28 text-right rounded-xl border-stone-200/90 bg-stone-50 font-semibold text-stone-900 text-base sm:text-sm py-1.5 h-9"
              />
            </div>
            {errors.expectedReturnRate && (
              <p className="text-red-500 text-xs">{errors.expectedReturnRate}</p>
            )}
            <Slider value={[Number(expectedReturnRate) || 0]} onValueChange={([v]) => setExpectedReturnRate(String(v))} min={1} max={30} step={0.5} className="w-full pt-1" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <Label htmlFor="timePeriod" className="text-[13px] sm:text-sm font-medium text-stone-700">Time Period (Years)</Label>
              <Input
                id="timePeriod"
                inputMode="numeric"
                value={timePeriod}
                onChange={(e) => setTimePeriod(e.target.value)}
                className="w-20 sm:w-28 text-right rounded-xl border-stone-200/90 bg-stone-50 font-semibold text-stone-900 text-base sm:text-sm py-1.5 h-9"
              />
            </div>
            {errors.timePeriod && (
              <p className="text-red-500 text-xs">{errors.timePeriod}</p>
            )}
            <Slider value={[Number(timePeriod) || 0]} onValueChange={([v]) => setTimePeriod(String(v))} min={1} max={40} step={1} className="w-full pt-1" />
          </div>

          {/* Results Block */}
          {calculatedResult && (
            <div className="pt-1">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center bg-stone-50/70 p-4 sm:p-5 rounded-2xl border border-stone-200/70">
                {/* Left: Donut Chart */}
                <div className="md:col-span-5 flex justify-center">
                  <div className="relative flex items-center justify-center">
                    <svg width={donutSize} height={donutSize} viewBox={`0 0 ${donutSize} ${donutSize}`} className="w-40 h-40 sm:w-44 sm:h-44">
                      {(() => {
                        const center = donutSize / 2;
                        const circStr = circumference.toFixed(2);
                        const investedLen = totalChartValue > 0
                          ? (investedValue / totalChartValue) * circumference
                          : circumference;
                        const investedStr = investedLen.toFixed(2);
                        return (
                          <g transform={`translate(${center}, ${center}) rotate(-90)`}>
                            <circle
                              r={r}
                              fill="none"
                              stroke={totalChartValue > 0 ? gainsColor : "#e7e5e4"}
                              strokeWidth={strokeWidth}
                            />
                            {totalChartValue > 0 && investedValue > 0 && (
                              <circle
                                r={r}
                                fill="none"
                                stroke={investedColor}
                                strokeWidth={strokeWidth}
                                strokeDasharray={`${investedStr} ${circStr}`}
                                strokeDashoffset={0}
                                className="transition-[stroke-dasharray] duration-200 ease-out motion-reduce:transition-none"
                              />
                            )}
                          </g>
                        );
                      })()}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
                      <span className="text-[10px] font-medium uppercase tracking-wider text-stone-500">
                        {investmentType === "swp" ? "Balance" : "Growth"}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-stone-900 tabular-nums leading-tight mt-0.5 max-w-[84px] truncate">
                        {investmentType === "swp"
                          ? formatCompactCurrency((calculatedResult as SWPResult).finalBalance)
                          : formattedGrowthMultiple}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Numbers Summary */}
                <div className="md:col-span-7 flex flex-col justify-center gap-3.5 text-left font-sans">
                  <div className="flex items-center justify-between pb-2.5 border-b border-stone-200/60">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: investedColor }} />
                      <span className="text-[13px] sm:text-sm text-stone-600 font-medium">Invested</span>
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-stone-900 tabular-nums">{formatLargeNumber(investedValue)}</span>
                  </div>

                  <div className="flex items-center justify-between pb-2.5 border-b border-stone-200/60">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: gainsColor }} />
                      <span className="text-[13px] sm:text-sm text-stone-600 font-medium">
                        {investmentType === "swp" ? "Withdrawn" : "Est. Returns"}
                      </span>
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-emerald-700 tabular-nums">
                      {formatLargeNumber(investmentType === "swp" ? (calculatedResult as SWPResult).totalWithdrawn : gainsValue)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-sm font-semibold text-stone-900">
                      {investmentType === "swp" ? "Final Balance" : "Total Value"}
                    </span>
                    <span className="text-lg sm:text-2xl font-bold font-sans text-stone-900 tracking-tight tabular-nums text-right">
                      {formatLargeNumber(
                        investmentType === "swp"
                          ? (calculatedResult as SWPResult).finalBalance
                          : (calculatedResult as CalculationResult).futureValue
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleShare}
                className="group mt-3.5 w-full py-2 h-10 bg-white hover:bg-emerald-700 active:scale-[0.99] text-stone-700 hover:text-white border border-stone-200/90 hover:border-emerald-700 rounded-full font-semibold text-sm tracking-wide transition-all shadow-2xs hover:shadow-xs flex items-center justify-center gap-2"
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