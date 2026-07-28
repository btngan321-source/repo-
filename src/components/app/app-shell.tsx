"use client";

import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { NavRail } from "./nav-rail";
import { ChatProvider } from "./chat-provider";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hideNav = pathname.startsWith("/app/messages");

  return (
    <ChatProvider>
      {!hideNav && <NavRail />}
      <main className="flex-1 min-w-0 min-h-0 flex flex-col">{children}</main>
    </ChatProvider>
  );
}
