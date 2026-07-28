"use client";

import { MessageSquare, UserPlus, Calendar, AtSign, Check } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";

const groups: { label: string; items: { icon: any; who: string; what: string; time: string; unread?: boolean }[] }[] = [
  {
    label: "اليوم",
    items: [
      { icon: AtSign, who: "ليلى سليم", what: "ذكرتك في # التصميم", time: "قبل 5د", unread: true },
      { icon: MessageSquare, who: "يوسف علي", what: "أرسل رسالة خاصة", time: "قبل 20د", unread: true },
      { icon: UserPlus, who: "منى حسن", what: "أرسلت طلب صداقة", time: "قبل ساعة", unread: true },
    ],
  },
  {
    label: "الأسبوع",
    items: [
      { icon: Calendar, who: "مطوّرو الويب", what: "فعالية جديدة: ورشة تصميم", time: "أمس" },
      { icon: MessageSquare, who: "فريق التصميم", what: "12 رسالة جديدة في # العامة", time: "أمس" },
      { icon: UserPlus, who: "خالد المنصور", what: "قبل طلب الصداقة", time: "الاثنين" },
    ],
  },
];

export default function Notifications() {
  return (
    <>
      <PageHeader
        title="الإشعارات"
        subtitle="3 غير مقروءة"
        actions={
          <button className="h-8 px-3 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5">
            <Check className="size-3.5" />
            تحديد الكل كمقروء
          </button>
        }
      />
      <div className="p-6 max-w-3xl mx-auto w-full space-y-6">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-2 px-1">
              {g.label}
            </div>
            <div className="rounded-lg border border-border bg-card divide-y divide-border">
              {g.items.map((it, i) => (
                <div key={i} className="flex items-start gap-3 p-4 hover:bg-subtle/50 transition-colors">
                  <div className="size-9 rounded-full bg-accent grid place-items-center shrink-0">
                    <it.icon className="size-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm">
                      <span className="font-medium">{it.who}</span>{" "}
                      <span className="text-muted-foreground">{it.what}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{it.time}</div>
                  </div>
                  {it.unread && <span className="size-2 rounded-full bg-primary shrink-0 mt-2" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
