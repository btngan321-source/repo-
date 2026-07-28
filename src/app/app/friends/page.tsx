"use client";

import { useState } from "react";
import { Search, MessageSquare, Phone, Video, MoreHorizontal, UserPlus, UserCheck, X, Star, Users, Clock } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { cn } from "@/lib/utils";
import { friendsList } from "@/lib/ripple-data";

const categories = ["الكل", "المتصلون", "مفضلة", "مقربون", "الطلبات", "مضافون"] as const;

const requests = [
  { name: "عمر السعيد", handle: "@omar", bio: "مصمم UI/UX", avatarBg: "bg-teal-500", mutual: 4 },
  { name: "هدى عبدالله", handle: "@huda", bio: "مهندسة كهرباء", avatarBg: "bg-violet-500", mutual: 2 },
];

export default function Friends() {
  const [tab, setTab] = useState<(typeof categories)[number]>("الكل");
  const [search, setSearch] = useState("");

  const onlineCount = friendsList.filter(f => f.online).length;
  const filtered = friendsList.filter(f => {
    const match = f.name.includes(search) || f.handle.includes(search);
    if (tab === "الكل") return match;
    if (tab === "المتصلون") return match && f.online;
    return match && f.category === tab;
  });

  return (
    <>
      <PageHeader
        title="الأصدقاء"
        subtitle={`${friendsList.length} صديق · ${onlineCount} متصلون الآن`}
        actions={
          <button className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90">
            <UserPlus className="size-3.5" />
            إضافة صديق
          </button>
        }
      />

      <div className="flex-1 flex flex-col min-h-0">

        {/* Main */}
        <div className="flex-1 min-w-0 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-1">
              {categories.map(c => {
                const count = c === "الطلبات" ? requests.length : c === "المتصلون" ? onlineCount : null;
                return (
                  <button key={c} onClick={() => setTab(c)}
                    className={cn("flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-medium transition-colors",
                      tab === c
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}>
                    {c === "مفضلة" && <Star className="size-3.5" />}
                    {c === "مقربون" && <Users className="size-3.5" />}
                    {c === "الطلبات" && <UserPlus className="size-3.5" />}
                    {c === "مضافون" && <UserCheck className="size-3.5" />}
                    {c === "المتصلون" && <Clock className="size-3.5" />}
                    {c === "الكل" && <Users className="size-3.5" />}
                    {c}
                    {count !== null && <span className="text-[10px] bg-accent/50 px-1.5 py-0.5 rounded">{count}</span>}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث عن صديق..."
                className="w-full bg-accent/30 border-0 rounded-lg pr-9 pl-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring/30" />
            </div>

            {/* Friend Requests */}
            {tab === "الطلبات" && (
              <div className="rounded-lg border border-border divide-y divide-border">
                <div className="px-4 py-2 text-xs font-medium text-muted-foreground">طلبات الصداقة ({requests.length})</div>
                {requests.map(r => (
                  <div key={r.handle} className="flex items-center gap-3 px-4 py-3">
                    <div className={cn("size-10 rounded-full grid place-items-center text-sm font-medium text-white", r.avatarBg)}>
                      {r.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.bio} · {r.mutual} مشترك</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="size-8 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90">
                        <UserCheck className="size-4" />
                      </button>
                      <button className="size-8 rounded-lg border border-border grid place-items-center text-muted-foreground hover:bg-accent">
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {requests.length === 0 && (
                  <div className="px-4 py-6 text-xs text-muted-foreground text-center">لا توجد طلبات صداقة</div>
                )}
              </div>
            )}

            {/* Friends List */}
            <div className="rounded-lg border border-border divide-y divide-border">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-xs text-muted-foreground text-center">لا يوجد أصدقاء في هذا التصنيف</div>
              ) : (
                filtered.map(f => (
                  <div key={f.handle} className="flex items-center gap-3 px-4 py-3 hover:bg-accent/20 transition-colors">
                    <div className="relative">
                      <div className={cn("size-10 rounded-full grid place-items-center text-sm font-medium text-white", f.avatarBg)}>
                        {f.name.charAt(0)}
                      </div>
                      {f.online && (
                        <span className="absolute -bottom-0.5 -left-0.5 size-3 rounded-full bg-green-500 border-2 border-background" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-medium truncate">{f.name}</span>
                        <span className="text-xs text-muted-foreground">{f.handle}</span>
                        {f.category === "مفضلة" && <Star className="size-3 text-amber-500 fill-amber-500" />}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {f.bio} · {f.mutual} أصدقاء مشتركون
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {[MessageSquare, Phone, Video].map((I, i) => (
                        <button key={i}
                          className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground hover:text-foreground transition-colors">
                          <I className="size-4" />
                        </button>
                      ))}
                      <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground hover:text-foreground transition-colors">
                        <MoreHorizontal className="size-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
