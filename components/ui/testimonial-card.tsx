import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  testimonial: string;
  avatarSrc?: string;
}

export function TestimonialCard({
  name,
  role,
  testimonial,
}: TestimonialCardProps) {
  return (
    <div className="w-full bg-white/90 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border border-stone-200/80 hover:border-stone-300 hover:shadow-xs transition-all duration-200 flex flex-col justify-between text-left h-full group">
      <div>
        <Quote className="w-4 h-4 text-emerald-800/35 mb-3" aria-hidden="true" />
        
        {/* Quote */}
        <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed break-words text-pretty">
          &ldquo;{testimonial}&rdquo;
        </p>
      </div>
      
      {/* Author Lockup */}
      <div className="pt-4 mt-5 border-t border-stone-100/90 w-full min-w-0">
        <p className="font-semibold text-sm text-stone-900 leading-tight truncate">{name}</p>
        <p className="text-xs sm:text-[13px] text-stone-500 mt-0.5 truncate">{role}</p>
      </div>
    </div>
  );
}
