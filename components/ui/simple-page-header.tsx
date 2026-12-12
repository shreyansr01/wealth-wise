import { AnimatedSection } from "@/components/ui/animated-section";
import { cn } from "@/lib/utils";

export function SimplePageHeader({ 
  title, 
  description, 
  badge,
  className 
}: { 
  title: string; 
  description: string; 
  badge?: string;
  badgeColorScheme?: 'orange' | 'blue' | 'purple' | 'emerald';
  color?: string;
  className?: string;
}) {
  return (
    <AnimatedSection
      animation="elegant-fade"
      delay={0}
      duration={300}
      className={cn("text-center flex flex-col items-center mb-5 sm:mb-6", className)}
    >
      {badge && (
        <span className="inline-block text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-0.5 rounded-full border border-emerald-200/60 mb-2.5">
          {badge}
        </span>
      )}
      <h1 className="text-[26px] sm:text-4xl lg:text-[40px] font-semibold font-serif text-stone-900 mb-1.5 tracking-[-0.02em] leading-[1.15]">
        {title}
      </h1>
      <p className="text-[14px] sm:text-base text-stone-600 max-w-xl mx-auto px-2 sm:px-0 leading-snug sm:leading-normal text-pretty">
        {description}
      </p>
    </AnimatedSection>
  );
}