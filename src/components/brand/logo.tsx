import { cn } from "@/lib/utils";

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="size-7 rounded-md bg-primary grid place-items-center">
        <svg viewBox="0 0 24 24" className="size-4 text-primary-foreground" fill="none">
          <path d="M5 5L12 3L19 5V12C19 16 15.5 19.5 12 20.5C8.5 19.5 5 16 5 12V5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      </div>
      {showText && <span className="font-display text-[17px] font-medium tracking-tight">كيفان</span>}
    </div>
  );
}