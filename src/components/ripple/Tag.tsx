import { cn } from "@/lib/utils";

export function Tag({
  children,
  color = "primary",
  className,
}: {
  children: React.ReactNode;
  color?: "primary" | "success" | "warning" | "purple" | "teal" | "neutral";
  className?: string;
}) {
  const styles: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    purple: "bg-purple/10 text-purple",
    teal: "bg-teal/10 text-teal",
    neutral: "bg-card text-muted-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium",
        styles[color],
        className,
      )}
    >
      {children}
    </span>
  );
}
