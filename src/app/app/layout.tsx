import { AppShell } from "@/components/app/app-shell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-dvh bg-background text-foreground flex flex-col overflow-hidden">
      <AppShell>{children}</AppShell>
    </div>
  );
}
