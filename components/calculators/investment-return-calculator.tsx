"use client";

import { useState } from "react";
import { InvestmentCalculatorCard } from "@/components/calculators/investment-calculator-card";
import { AnimatedSection } from "@/components/ui/animated-section";

export default function InvestmentCalculator() {
  const [investmentType, setInvestmentType] = useState("sip");

  return (
    <AnimatedSection animation="fade-up" delay={0} duration={350}>
      <div className="w-full max-w-3xl mx-auto font-sans">
        <InvestmentCalculatorCard
          investmentType={investmentType}
          onInvestmentTypeChange={setInvestmentType}
        />
      </div>
    </AnimatedSection>
  );
}
