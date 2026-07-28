"use client";

import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";
import { communitiesList, addCommunityEntry } from "@/lib/ripple-data";
import Link from "next/link";
import { cn } from "@/lib/utils";

const proCategories = ["تقنية", "تصميم", "أعمال", "ريادة", "AI", "تسويق", "كتابة"];

export default function CommunitiesPage() {
  const [q, setQ] = useState("");
  const [list, setList] = useState(communitiesList);

  const filtered = useMemo(
    () => list.filter((c) => !q || c.name.includes(q) || c.desc.includes(q)),
    [q, list],
  );

  const colorMap: Record<string, string> = {
    تقنية: "bg-primary", تصميم: "bg-purple",
    أعمال: "bg-warning", ريادة: "bg-destructive",
    AI: "bg-success", تسويق: "bg-purple",
    إعلام: "bg-warning", تعليم: "bg-success",
    فنون: "bg-purple",
  };

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] min-h-0">
      <aside className="flex flex-col min-h-0 border-l border-border">
        <div className="shrink-0 p-3 border-b border-border">
          <div className="relative">
            <Search className="size-3.5 absolute top-1/2 -translate-y-1/2 right-2.5 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)}
              placeholder="ابحث عن مجتمع..."
              className="w-full h-8 pr-8 pl-3 text-xs bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="mt-8 text-center text-sm text-muted-foreground">لم يتم العثور على نتائج</div>
          ) : (
            <div className="space-y-0.5 p-2">
              {filtered.map((c) => {
                const gradient = colorMap[c.tag] || "bg-primary";
                return (
                  <Link key={c.id} href={`/app/communities/${c.id}`}
                    className="flex items-center gap-3 px-3 h-14 rounded-lg transition-colors hover:bg-accent"
                  >
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${gradient} text-sm font-bold text-white`}>
                      {c.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium truncate">k/{c.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{c.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </aside>

      <div className="hidden lg:flex flex-col items-center justify-center gap-4 px-6">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary">
          <span className="text-2xl font-bold text-primary-foreground">ك</span>
        </div>
        <h2 className="text-lg font-semibold">اختر مجتمعاً</h2>
        <p className="text-sm text-muted-foreground text-center max-w-sm leading-relaxed">
          استعرض المجتمعات من القائمة وانضم لما يناسب اهتماماتك
        </p>
        <span className="text-xs text-muted-foreground">{list.length} مجتمع نشط</span>
      </div>
    </div>
  );
}
