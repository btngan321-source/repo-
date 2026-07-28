import { cn } from "@/lib/utils";

const colors = [
  "bg-primary",
  "bg-success",
  "bg-warning",
  "bg-purple",
  "bg-teal",
  "bg-destructive",
  "bg-chart-2",
];

function pick(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return colors[h % colors.length];
}

export function Avatar({
  name,
  size = 40,
  online,
  className,
}: {
  name: string;
  size?: number;
  online?: boolean;
  className?: string;
}) {
  const letter = name.trim().charAt(0);
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      <div
        className={cn(
          "grid h-full w-full place-items-center rounded-full font-semibold text-white",
          pick(name),
        )}
        style={{ fontSize: size * 0.42 }}
      >
        {letter}
      </div>
      {online !== undefined && (
        <span
          className={cn(
            "absolute bottom-0 left-0 block h-2.5 w-2.5 rounded-full ring-2 ring-background",
            online ? "bg-success" : "bg-muted-foreground",
          )}
        />
      )}
    </div>
  );
}
