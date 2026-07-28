"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { currentUser, communitiesList } from "@/lib/ripple-data";

const commonTags = ["سؤال", "نقاش", "فكرة", "دليل", "أخبار", "استطلاع", "تحدي", "وظائف", "فعاليات", "UI/UX", "Open Source", "DevOps", "أمان"];

export default function CreatePost() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [community, setCommunity] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const canSubmit = title.trim().length > 0 && content.trim().length > 0 && community;

  function toggleTag(t: string) {
    setTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="h-12 border-b border-border px-4 flex items-center gap-3 bg-background shrink-0">
        <button onClick={() => router.back()} className="size-7 rounded-lg grid place-items-center text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="size-4" />
        </button>
        <span className="text-sm font-medium">موضوع جديد</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full px-5 py-5 space-y-5">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-full grid place-items-center text-xs font-medium text-white shrink-0 bg-primary">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-medium">{currentUser.name}</div>
              <div className="text-[10px] text-muted-foreground">@{currentUser.username}</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">المجتمع</label>
            <select value={community} onChange={e => setCommunity(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-card border border-border text-sm outline-none focus:ring-2 focus:ring-ring/30">
              <option value="">اختر مجتمع...</option>
              {communitiesList.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">العنوان</label>
            <input value={title} onChange={e => setTitle(e.target.value)}
              placeholder="عنوان الموضوع..."
              className="w-full h-10 px-3 rounded-lg bg-card border border-border text-sm outline-none focus:ring-2 focus:ring-ring/30 placeholder:text-muted-foreground" />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">المحتوى</label>
            <textarea value={content} onChange={e => setContent(e.target.value)}
              placeholder="اكتب محتوى موضوعك هنا..."
              rows={8}
              className="w-full px-3 py-2.5 rounded-lg bg-card border border-border text-sm outline-none focus:ring-2 focus:ring-ring/30 placeholder:text-muted-foreground resize-none" />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">الوسوم (اختياري)</label>
            <div className="flex gap-1.5 flex-wrap">
              {commonTags.map(t => (
                <button key={t} onClick={() => toggleTag(t)}
                  className={cn("px-2.5 h-7 rounded-full text-[11px] font-medium border transition-colors",
                    tags.includes(t)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/30"
                  )}>
                  {tags.includes(t) && <X className="size-2.5 inline mr-1" />}
                  {t}
                </button>
              ))}
            </div>
            {tags.length > 0 && (
              <div className="flex items-center gap-1.5 pt-1">
                {tags.map(t => (
                  <span key={t} className="px-2 h-5 rounded-full bg-primary/10 text-[10px] font-medium text-primary">{t}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-3 bg-background shrink-0">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button onClick={() => router.back()}
            className="h-9 px-4 rounded-lg text-xs font-medium text-muted-foreground hover:bg-accent transition-colors">
            إلغاء
          </button>
          <button disabled={!canSubmit}
            className={cn("h-9 px-5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-opacity",
              canSubmit ? "bg-primary text-primary-foreground hover:opacity-90" : "bg-accent text-muted-foreground cursor-not-allowed"
            )}>
            <Send className="size-3.5" />
            نشر الموضوع
          </button>
        </div>
      </div>
    </div>
  );
}
