'use client';

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Info } from "lucide-react";
import { siteConfig, formatWhatsAppNumber } from "@/lib/site-config";

interface AdvisorInfo {
  name: string;
  profession: string;
  phone: string;
  email: string;
  address: string;
}

const CREDENTIAL_TIPS = {
  cert: "Licensed through SEBI/NISM (mutual funds) and IRDAI (insurance) to advise families.",
  arn: "AMFI Registration Number (ARN-155875). Verifies official mutual fund distributor registration.",
} as const;

export function AdvisorSection({ advisor }: { advisor: AdvisorInfo }) {
  const telUrl = `tel:+${formatWhatsAppNumber(advisor.phone)}`;
  // Display a concise city/locality label in the inline contact row while keeping full address for Google Maps
  const displayAddress = advisor.address.replace(/,\s*West Bengal,\s*India$/i, "");
  const [openTip, setOpenTip] = useState<"cert" | "arn" | null>(null);
  const credentialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openTip) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (credentialRef.current && !credentialRef.current.contains(e.target as Node)) {
        setOpenTip(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenTip(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openTip]);

  return (
    <section className="max-w-[740px] mx-auto px-4 sm:px-6">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-stone-200/80 p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col md:flex-row items-center gap-5 sm:gap-6">
          {/* Left - Portrait */}
          <div className="relative w-28 sm:w-32 aspect-[3/4] shrink-0 rounded-2xl overflow-hidden border border-stone-200/80 bg-stone-100 shadow-2xs mx-auto md:mx-0">
            <Image
              src="/advisor-sketch.png"
              alt={advisor.name}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 640px) 112px, 128px"
            />
          </div>

          {/* Right - Profile & Direct Channels */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1 min-w-0">
            <div>
              {/* Regulatory Eyebrow with Hover/Single-Tap Tooltips */}
              <div
                ref={credentialRef}
                className="relative flex flex-wrap items-center justify-center md:justify-start gap-x-3 sm:gap-x-2 gap-y-1 text-xs sm:text-[13px] mb-1.5 font-medium text-emerald-800"
              >
                <button
                  type="button"
                  onClick={() => setOpenTip((prev) => (prev === "cert" ? null : "cert"))}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setOpenTip("cert");
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") setOpenTip(null);
                  }}
                  aria-expanded={openTip === "cert"}
                  className="inline-flex items-center gap-1 font-semibold underline decoration-emerald-700/35 decoration-dotted underline-offset-[3px] hover:text-emerald-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 rounded"
                >
                  <span>{advisor.profession}</span>
                  <Info className="w-3 h-3 text-emerald-700/60 shrink-0" aria-hidden="true" />
                </button>

                <span className="hidden sm:inline text-stone-300" aria-hidden="true">•</span>

                <button
                  type="button"
                  onClick={() => setOpenTip((prev) => (prev === "arn" ? null : "arn"))}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setOpenTip("arn");
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") setOpenTip(null);
                  }}
                  aria-expanded={openTip === "arn"}
                  className="inline-flex items-center gap-1 font-semibold tabular-nums underline decoration-emerald-700/35 decoration-dotted underline-offset-[3px] hover:text-emerald-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 rounded"
                >
                  <span>ARN: 155875</span>
                  <Info className="w-3 h-3 text-emerald-700/60 shrink-0" aria-hidden="true" />
                </button>

                {openTip && (
                  <div
                    role="tooltip"
                    className="absolute top-full mt-2 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 z-30 w-[min(272px,calc(100vw-3rem))] rounded-xl bg-stone-900 px-3.5 py-2.5 text-left text-xs font-normal leading-relaxed text-stone-100 shadow-lg pointer-events-none"
                  >
                    {CREDENTIAL_TIPS[openTip]}
                  </div>
                )}
              </div>

              <h2 className="text-[22px] sm:text-[30px] font-semibold font-serif text-stone-900 tracking-[-0.015em] leading-tight">
                {advisor.name}
              </h2>
              <p className="text-sm sm:text-[15px] text-stone-600 mt-1 leading-snug sm:leading-normal text-pretty max-w-md">
                Helping families pick the right plans, sort paperwork, and settle claims.
              </p>
            </div>

            {/* Clean Inline Contact Row */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-5 mt-4 pt-4 border-t border-stone-100 w-full">
              <a
                href={telUrl}
                className="group inline-flex items-center gap-1.5 py-1 text-xs sm:text-[13px] font-medium text-stone-700 hover:text-emerald-800 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-700 transition-colors shrink-0" />
                <span className="tabular-nums">{advisor.phone}</span>
              </a>

              <a
                href={`mailto:${advisor.email}`}
                className="group inline-flex items-center gap-1.5 py-1 text-xs sm:text-[13px] font-medium text-stone-700 hover:text-emerald-800 transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-700 transition-colors shrink-0" />
                <span>{advisor.email}</span>
              </a>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(advisor.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 py-1 text-xs sm:text-[13px] font-medium text-stone-700 hover:text-emerald-800 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-700 transition-colors shrink-0" />
                <span>{displayAddress}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Advisor() {
  const advisorData: AdvisorInfo = {
    name: siteConfig.name,
    profession: "NISM & IRDA Certified",
    phone: siteConfig.phone,
    email: siteConfig.email,
    address: siteConfig.address,
  };

  return <AdvisorSection advisor={advisorData} />;
}