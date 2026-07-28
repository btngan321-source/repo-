"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessagesSquare, LayoutGrid, Plus, Search, Bell, Phone, User } from "lucide-react";
import { currentUser } from "@/lib/ripple-data";
import { Avatar } from "@/components/ripple/Avatar";
import { useChat } from "./chat-provider";
import { cn } from "@/lib/utils";

export function NavRail() {
  const pathname = usePathname();
  const chat = useChat();

  const iconBtn = (active: boolean) =>
    cn(
      "grid h-8 w-8 place-items-center rounded-lg transition-colors",
      active
        ? "text-primary bg-primary/10"
        : "text-muted-foreground hover:text-foreground hover:bg-card"
    );

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="mx-auto flex h-12 max-w-[1280px] items-center px-4 justify-between">
        <Link href="/app" className="flex items-center gap-2 shrink-0">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-primary">
            <span className="text-[10px] font-bold text-primary-foreground">ك</span>
          </div>
          <span className="text-sm font-bold tracking-tight hidden sm:inline">كيفان</span>
        </Link>

        <div className="relative flex-1 max-w-xl mx-6">
          <Search className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            className="h-9 w-full rounded-full border border-border bg-card pr-9 pl-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/25 transition"
            placeholder="ابحث في كيفان..."
          />
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={chat.toggle}
            title="المحادثات"
            aria-label="المحادثات"
            className={iconBtn(chat.open)}
          >
            <MessagesSquare className="h-4 w-4" />
          </button>

          <Link href="/app/communities" title="المجتمعات" aria-label="المجتمعات" className={iconBtn(pathname.startsWith("/app/communities"))}>
            <LayoutGrid className="h-4 w-4" />
          </Link>

          <Link href="/app/notifications" title="الإشعارات" aria-label="الإشعارات" className={iconBtn(pathname.startsWith("/app/notifications"))}>
            <Bell className="h-4 w-4" />
          </Link>

          <Link href="/app/calls" title="المكالمات" aria-label="المكالمات" className={iconBtn(pathname.startsWith("/app/calls"))}>
            <Phone className="h-4 w-4" />
          </Link>

          <Link href="/app/profile" title="الملف الشخصي" aria-label="الملف الشخصي" className={iconBtn(pathname.startsWith("/app/profile"))}>
            <User className="h-4 w-4" />
          </Link>

          <div className="mx-1.5 h-5 w-px bg-border" />

          <Link
            href="/app/forums/create"
            title="إضافة بوست"
            aria-label="إضافة بوست"
            className="flex h-8 items-center gap-1 rounded-full bg-primary px-3 text-primary-foreground text-xs font-medium hover:opacity-90 transition"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">جديد</span>
          </Link>

          <Link href="/app/dash" className="mr-1.5 grid h-8 w-8 place-items-center rounded-full border border-border">
            <Avatar name={currentUser.name} size={24} />
          </Link>
        </div>
      </div>
    </header>
  );
}
