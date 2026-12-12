import React from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

const partnerLogos = [
    { src: '/axis.png', alt: 'Axis Mutual Fund' },
    { src: '/birla.jpeg', alt: 'Birla Mutual Fund' },
    { src: '/care.png', alt: 'Care Health Insurance' },
    { src: '/gic.jpeg', alt: 'GIC Housing Finance' },
    { src: '/hdfc.png', alt: 'HDFC Mutual Fund' },
    { src: '/icici.png', alt: 'ICICI Prudential Mutual Fund' },
    { src: '/kotak.png', alt: 'Kotak Mutual Fund' },
    { src: '/lic.png', alt: 'LIC' },
    { src: '/nippon.png', alt: 'Nippon India Mutual Fund' },
    { src: '/sbi.png', alt: 'SBI Mutual Fund' },
    { src: '/starhealth.png', alt: 'Star Health Insurance' },
    { src: '/tata.jpeg', alt: 'Tata Mutual Fund' },
    { src: '/uti.png', alt: 'UTI Mutual Fund' },
];

const Partners = ({ className }: { className?: string }) => {
    return (
        <section className={cn("pb-4 sm:pb-8", className)}>
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center mb-6 sm:mb-8">
                    <h2 className="text-2xl sm:text-[30px] font-semibold font-serif text-stone-900 tracking-[-0.015em] leading-tight">
                        Fund Houses &amp; Insurers We Work With
                    </h2>
                </div>
                <div
                    className="w-full inline-flex flex-nowrap overflow-hidden group
                    [mask-image:_linear-gradient(to_right,transparent_0,_black_32px,_black_calc(100%-32px),transparent_100%)] sm:[mask-image:_linear-gradient(to_right,transparent_0,_black_96px,_black_calc(100%-96px),transparent_100%)]"
                >
                    <ul 
                        className="flex items-center justify-center md:justify-start [&_li]:mx-2 sm:[&_li]:mx-3.5 
                        animate-infinite-scroll motion-reduce:animate-none group-hover:[animation-play-state:paused]"
                    >
                        {partnerLogos.map((logo, index) => (
                            <li key={index} className="flex-shrink-0">
                                <div className="h-[82px] sm:h-[94px] w-[156px] sm:w-48 rounded-2xl border border-stone-200/60 bg-white/80 flex items-center justify-center p-2.5 sm:p-3.5 shadow-2xs hover:border-stone-300/80 hover:bg-white transition-all duration-200 overflow-hidden">
                                    <Image 
                                        src={logo.src} 
                                        alt={logo.alt} 
                                        width={144} 
                                        height={60} 
                                        className="max-h-12 sm:max-h-14 max-w-[122px] sm:max-w-[140px] w-auto h-auto object-contain mix-blend-multiply" 
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                    <ul 
                        className="flex items-center justify-center md:justify-start [&_li]:mx-2 sm:[&_li]:mx-3.5 
                        animate-infinite-scroll motion-reduce:animate-none group-hover:[animation-play-state:paused]" 
                        aria-hidden="true"
                    >
                        {partnerLogos.map((logo, index) => (
                            <li key={index} className="flex-shrink-0">
                                <div className="h-[82px] sm:h-[94px] w-[156px] sm:w-48 rounded-2xl border border-stone-200/60 bg-white/80 flex items-center justify-center p-2.5 sm:p-3.5 shadow-2xs hover:border-stone-300/80 hover:bg-white transition-all duration-200 overflow-hidden">
                                    <Image 
                                        src={logo.src} 
                                        alt={logo.alt} 
                                        width={144} 
                                        height={60} 
                                        className="max-h-12 sm:max-h-14 max-w-[122px] sm:max-w-[140px] w-auto h-auto object-contain mix-blend-multiply" 
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Partners;