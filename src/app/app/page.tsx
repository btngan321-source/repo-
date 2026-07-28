"use client";

import { useState } from "react";
import { Compass, Users, ChevronDown, Flame, Clock, TrendingUp, Plus, Sparkles } from "lucide-react";
import { communitiesList, eventsList, feedPosts } from "@/lib/ripple-data";
import { PostCard } from "@/components/ripple/PostCard";
import { Avatar } from "@/components/ripple/Avatar";
import Link from "next/link";

export default function HomeFeed() {
  const [tab, setTab] = useState<"hot" | "new" | "top">("hot");
  const [openCommunities, setOpenCommunities] = useState(true);
  const [openDiscover, setOpenDiscover] = useState(true);

  const discoverItems = ["التصوير", "الألعاب", "المالية", "العلوم"];

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="mx-auto grid max-w-screen-xl grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-[280px_1fr_300px]">
        {/* RIGHT SIDEBAR */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-2xl border border-border bg-card">
              <button
                onClick={() => setOpenCommunities(s => !s)}
                className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-primary" /> المجتمعات
                </span>
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition ${openCommunities ? "" : "-rotate-90"}`} />
              </button>
              {openCommunities && (
                <div className="border-t border-border px-2 pb-2">
                  {communitiesList.map((c) => (
                    <Link
                      key={c.id}
                      href={`/app/communities/${c.id}`}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-card transition"
                    >
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                        {c.name.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{c.name}</div>
                        <div className="text-[11px] text-muted-foreground">{c.members} عضو</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-card">
              <button
                onClick={() => setOpenDiscover(s => !s)}
                className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Compass className="h-4 w-4 text-purple" /> اكتشف
                </span>
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition ${openDiscover ? "" : "-rotate-90"}`} />
              </button>
              {openDiscover && (
                <div className="border-t border-border px-2 pb-2">
                  {discoverItems.map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-card cursor-pointer transition">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-2 border border-border text-sm font-medium">
                        {item.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1 font-medium">k/{item}</div>
                      <button className="rounded-lg border border-border px-3 py-1 text-[11px] font-semibold text-primary hover:bg-card transition">
                        + انضم
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN FEED */}
        <main className="min-w-0">
          <div className="mb-6 inline-flex items-center gap-1.5 rounded-2xl border border-border bg-card p-1.5">
            {[
              { k: "hot", label: "الأكثر تفاعلاً", icon: Flame },
              { k: "new", label: "الأحدث", icon: Clock },
              { k: "top", label: "الأعلى تقييماً", icon: TrendingUp },
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.k;
              return (
                <button
                  key={t.k}
                  onClick={() => setTab(t.k as typeof tab)}
                  className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition ${
                    active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-card"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            {feedPosts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </main>

        {/* LEFT COLUMN */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-2xl border border-border bg-primary p-6 text-primary-foreground">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4" /> أهلاً بك في كيفان
              </div>
              <p className="mt-2 text-sm opacity-90 leading-relaxed">
                انشئ منشورك الأول، انضم لمجتمع، أو ابدأ منتدى جديد.
              </p>
              <button className="mt-5 w-full rounded-xl bg-white/20 px-4 py-2.5 text-sm font-semibold hover:bg-white/30 transition flex items-center justify-center gap-2">
                <Plus className="h-4 w-4" /> منشور جديد
              </button>
            </div>

            <div className="rounded-2xl border border-border bg-card">
              <div className="border-b border-border px-5 py-4 text-sm font-semibold">فعاليات قادمة</div>
              <div className="divide-y divide-border">
                {eventsList.slice(0, 3).map((e) => (
                  <div key={e.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-card transition cursor-pointer">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-card border border-border text-center">
                      <div className="text-[10px] text-muted-foreground">{e.when.split("·")[0]?.trim()}</div>
                      <div className="text-lg font-bold text-foreground">{e.members}</div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{e.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{e.when} · {e.where}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="mb-4 text-sm font-semibold">الأصدقاء المتصلون</div>
              <div className="flex flex-wrap gap-2">
                {["ليلى", "خالد", "أحمد", "نور", "سارة"].map((n) => (
                  <div key={n} className="flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pe-4 ps-1.5 text-xs hover:bg-card transition cursor-pointer">
                    <Avatar name={n} size={24} online />
                    <span className="font-medium">{n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <button className="fixed bottom-8 left-8 z-30 grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground lg:hidden shadow-lg">
          <Plus className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
