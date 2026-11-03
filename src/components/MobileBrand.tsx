import { cn } from "@/lib/utils";

interface MobileBrandProps {
  className?: string;
}

export function MobileBrand({ className }: MobileBrandProps) {
  return (
    <div className={cn("flex items-center gap-2.5 min-w-0 flex-shrink-0", className)}>
      <img
        src="/images/SocialInsightLogo.png"
        alt=""
        className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl object-contain flex-shrink-0"
      />
      <span
        aria-label="SocialInsight"
        className="font-semibold text-base sm:text-lg tracking-tight text-foreground whitespace-nowrap"
      >
        <span aria-hidden="true" className="sm:hidden">Sociallnsight</span>
        <span aria-hidden="true" className="hidden sm:inline">SocialInsight</span>
      </span>
    </div>
  );
}
