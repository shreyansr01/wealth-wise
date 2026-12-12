'use client';

import Link from "next/link";
import {
  Heart,
  ClipboardList,
  FileText,
  ShieldCheck,
  ArrowUpRight,
  MessageCircle,
  TrendingUp,
  Calculator,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { Button } from "@/components/ui/button";
import Advisor from "@/components/landing/advisor";
import Partners from "@/components/landing/partners";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";

export default function HomeContent() {
  const { name: clientName, firstName: clientFirstName } = siteConfig;

  const coreServices = [
    {
      title: "Mutual Funds",
      description: "Monthly SIPs and goal-based portfolios.",
      icon: TrendingUp,
      href: "/invest#mutual-funds",
    },
    {
      title: "Health Insurance",
      description: "Cashless hospital cover with claim support.",
      icon: Heart,
      href: "/insurance#health-insurance",
    },
    {
      title: "Life Insurance",
      description: "LIC term and pension plans for families.",
      icon: ShieldCheck,
      href: "/insurance#life-insurance",
    },
    {
      title: "Income Tax Filing (ITR)",
      description: "Accurate tax returns and faster refunds.",
      icon: ClipboardList,
      href: "/documents#income-tax-filing",
    },
    {
      title: "Document Services",
      description: "PAN, Aadhaar, licences, RC transfer, and permits.",
      icon: FileText,
      href: "/documents",
    },
    {
      title: "Financial Calculators",
      description: "Planners for SIPs, college, marriage, and retirement.",
      icon: Calculator,
      href: "/calculators",
    },
  ];

  const proofMetrics = [
    { value: "750+", label: "Families Guided" },
    { value: "19+", label: "Years Experience" },
    { value: "₹30L+", label: "Active MF Portfolio" },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Section - Open & Breathable */}
      <AnimatedSection
        animation="fade-up"
        delay={0}
        duration={400}
        className="max-w-4xl mx-auto pt-2 sm:pt-6 text-center flex flex-col items-center px-4"
      >
        <h1 className="text-[30px] sm:text-5xl lg:text-[54px] font-semibold font-serif text-stone-900 tracking-[-0.02em] leading-[1.12] text-balance">
          Personal Guidance for Your Money &amp; Paperwork
        </h1>

        <p className="text-[14.5px] sm:text-[17px] text-stone-600 max-w-xl mx-auto mt-2.5 sm:mt-3.5 leading-snug sm:leading-normal text-pretty">
          Direct help from <span className="font-semibold text-stone-900">{clientName}</span> for mutual funds, insurance, ITRs, and everyday documents.
        </p>

        {/* Primary Call to Action */}
        <div className="flex justify-center mt-6 sm:mt-8 w-full max-w-xs sm:max-w-none mx-auto">
          <a
            href={getWhatsAppUrl(`Hi ${clientFirstName}, I'd like a free consultation.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-block"
            aria-label="Contact on WhatsApp"
          >
            <Button 
              size="lg" 
              className="w-full sm:w-56 h-11 px-6 rounded-full text-sm font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white border border-transparent"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Free Consultation</span>
            </Button>
          </a>
        </div>

        {/* Clean Proof Metrics Bar */}
        <div className="w-full max-w-2xl mt-8 sm:mt-12 pt-6 sm:pt-7 border-t border-stone-200/60">
          <div className="grid grid-cols-3 gap-3 sm:gap-8">
            {proofMetrics.map((metric, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <span className="text-xl sm:text-[32px] font-bold font-sans text-stone-900 tracking-tight tabular-nums leading-none">
                  {metric.value}
                </span>
                <span className="text-[11px] sm:text-[13.5px] text-stone-500 font-medium mt-1.5 leading-tight">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Core Services Section */}
      <AnimatedSection id="core-services-section" className="text-center scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6 sm:mb-8 flex flex-col items-center">
          <h2 className="text-2xl sm:text-[32px] font-semibold font-serif text-stone-900 tracking-[-0.015em] leading-tight">
            Core Services
          </h2>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {coreServices.map((service, index) => (
            <Link href={service.href} key={index} className="h-full block">
              <div className="p-5 sm:p-6 rounded-2xl border border-stone-200/80 bg-white/90 hover:bg-white hover:border-stone-300 hover:shadow-xs hover:-translate-y-0.5 active:scale-[0.99] active:bg-stone-50/90 transition-all duration-200 flex items-start justify-between gap-3 text-left h-full group">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 text-stone-600 group-hover:text-emerald-700 transition-colors duration-200 flex-shrink-0">
                    <service.icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-base sm:text-[17px] text-stone-900 group-hover:text-emerald-950 transition-colors tracking-tight leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-stone-600 mt-1 leading-snug sm:leading-normal">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-stone-800 opacity-40 sm:opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 mt-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </AnimatedSection>

      {/* Advisor Profile Section */}
      <AnimatedSection>
        <Advisor />
      </AnimatedSection>

      {/* Client Testimonials */}
      <AnimatedSection className="text-center max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6 sm:mb-8 flex flex-col items-center">
          <h2 className="text-2xl sm:text-[32px] font-semibold font-serif text-stone-900 tracking-[-0.015em] leading-tight">
            What Clients Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full">
          <TestimonialCard
            name="Apurbo Saha"
            role="CEO, GS Diesel Company"
            testimonial={`${clientFirstName} sorted out our health cover and mutual funds with zero confusion. Clear advice and quick replies.`}
          />
          <TestimonialCard
            name="Sanchita Mondal"
            role="Cashier, State Bank of India"
            testimonial={`He explains funds in plain words so you know where your money goes. Any question I have gets a straight answer right away.`}
          />
          <TestimonialCard
            name="Dr. Debashis Sarkar"
            role="Physician"
            testimonial={`With long hospital shifts, I rarely have time for paperwork. ${clientFirstName} handled our term and health policies quickly.`}
          />
        </div>
      </AnimatedSection>

      {/* Trusted Partners */}
      <AnimatedSection>
        <Partners />
      </AnimatedSection>

    </div>
  );
}
