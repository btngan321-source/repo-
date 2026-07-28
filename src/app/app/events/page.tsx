"use client";

import { Calendar, Clock, MapPin, Plus, Users } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { eventsList } from "@/lib/ripple-data";

const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

export default function Events() {
  return (
    <>
      <PageHeader
        title="الفعاليات"
        subtitle="فعالياتك القادمة وفعاليات مجتمعاتك"
        actions={
           <button className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90">
            <Plus className="size-3.5" />
            إنشاء فعالية
          </button>
        }
      />

      <div className="p-6 max-w-6xl mx-auto w-full space-y-3">
        {eventsList.map((e) => (
          <div key={e.id} className="rounded-xl border border-border bg-card p-5 flex gap-5 items-start">
            <div className="shrink-0 w-16 rounded-lg border border-border overflow-hidden text-center">
              <div className="bg-primary text-primary-foreground text-[10px] font-medium py-1 uppercase tracking-wider">
                {months[new Date().getMonth()]}
              </div>
              <div className="py-2 text-2xl font-medium tracking-tight">{(e.id.charCodeAt(e.id.length - 1) % 28) + 1}</div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{e.tag}</span>
              </div>
              <h3 className="font-medium mb-2">{e.title}</h3>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {e.when}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {e.where}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5" />
                  {e.members} مشترك
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <button className="h-8 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90">
                المشاركة
              </button>
              <button className="h-8 px-4 rounded-lg border border-border text-xs font-medium hover:bg-subtle">
                تفاصيل
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
