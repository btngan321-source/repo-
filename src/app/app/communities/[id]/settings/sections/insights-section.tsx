"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Users, Hash, MessageSquare, Paperclip, Mic, Smile, Camera, Link,
  TrendingUp, Activity, Star, Clock, Zap, BarChart3,
} from "lucide-react";
import { api, Card } from "../shared";

export default function InsightsSection({ communityId }: { communityId: string }) {
  const [stats, setStats] = useState<{ members: number; channels: number; messages: number } | null>(null);

  useEffect(() => {
    api(`/api/servers/${communityId}/stats`).then(setStats).catch(() => {});
  }, [communityId]);

  const totalMsgs = 54720;
  const totalVoice = 1840;
  const totalFiles = 1260;
  const totalReactions = 8920;

  const kpiCards = [
    { label: "الأعضاء", value: (stats?.members ?? 0).toLocaleString(), icon: Users, color: "text-primary", bg: "bg-primary/10" },
    { label: "القنوات", value: (stats?.channels ?? 0).toLocaleString(), icon: Hash, color: "text-success", bg: "bg-success/10" },
    { label: "الرسائل", value: totalMsgs.toLocaleString(), icon: MessageSquare, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "الملفات", value: totalFiles.toLocaleString(), icon: Paperclip, color: "text-sky-500", bg: "bg-sky-500/10" },
    { label: "دقائق صوتية", value: totalVoice.toLocaleString(), icon: Mic, color: "text-violet-500", bg: "bg-violet-500/10" },
    { label: "تفاعلات", value: totalReactions.toLocaleString(), icon: Smile, color: "text-rose-500", bg: "bg-rose-500/10" },
  ];

  const messageTypes = [
    { label: "نصية", value: "38,400", pct: 70, color: "#22c55e" },
    { label: "صور", value: "8,200", pct: 15, color: "#38bdf8" },
    { label: "صوتية", value: "3,920", pct: 7, color: "#a855f7" },
    { label: "ملفات", value: "2,600", pct: 5, color: "#f59e0b" },
    { label: "ملصقات", value: "1,600", pct: 3, color: "#ef4444" },
  ];

  const monthlyGrowth = [
    { h: 30, label: "ينا" }, { h: 45, label: "فبر" }, { h: 38, label: "مار" },
    { h: 55, label: "أبر" }, { h: 48, label: "ماي" }, { h: 65, label: "يون" },
    { h: 60, label: "يول" }, { h: 78, label: "أغس" }, { h: 72, label: "سبت" },
    { h: 90, label: "أكت" }, { h: 85, label: "نوف" }, { h: 100, label: "ديس" },
  ];

  const hourlyActivity = [10,15,25,40,55,70,85,95,75,50,30,20,15,20,35,50,65,80,90,85,60,40,25,15];

  const topChannels = [
    { name: "عام", msgs: 1240, color: "#22c55e" },
    { name: "تطوير", msgs: 890, color: "#38bdf8" },
    { name: "تصميم", msgs: 560, color: "#a855f7" },
    { name: "صوتي", msgs: 340, color: "#f59e0b" },
    { name: "فرص", msgs: 210, color: "#ef4444" },
  ];

  const topMembers = [
    { name: "أحمد", msgs: 3420, hue: 40 },
    { name: "ليلى", msgs: 2800, hue: 210 },
    { name: "يوسف", msgs: 2150, hue: 30 },
    { name: "مريم", msgs: 1890, hue: 320 },
    { name: "نور", msgs: 1320, hue: 260 },
  ];

  const recentEvents = [
    { event: "انضم أحمد إلى المجتمع", time: "قبل 5د", icon: Users, color: "text-success" },
    { event: "تم حذف رسالة في #عام", time: "قبل 12د", icon: MessageSquare, color: "text-destructive" },
    { event: "رفع ملف design.psd", time: "قبل 23د", icon: Paperclip, color: "text-primary" },
    { event: "مكالمة صوتية (45د)", time: "قبل 1س", icon: Mic, color: "text-violet-500" },
    { event: "ترقية يوسف إلى مشرف", time: "قبل 2س", icon: Star, color: "text-amber-500" },
  ];

  const performance = [
    { label: "معدل الرسائل/يوم", value: "1,824", change: "+12%", up: true },
    { label: "أعضاء جدد/أسبوع", value: "47", change: "+8%", up: true },
    { label: "مدة الجلسة", value: "18د", change: "-3%", up: false },
    { label: "نسبة التفاعل", value: "73%", change: "+5%", up: true },
  ];

  const extraMetrics = [
    { label: "مقاطع فيديو", value: "430", icon: Camera, color: "text-primary" },
    { label: "روابط مضمنة", value: "3,210", icon: Link, color: "text-sky-500" },
    { label: "معدل النمو", value: "+8.3%", icon: TrendingUp, color: "text-success" },
    { label: "ذروة النشاط", value: "09 م", icon: Clock, color: "text-amber-500" },
  ];

  return (
    <>
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="size-6 text-primary" />
        <div>
          <h2 className="text-2xl font-medium">الإحصائيات</h2>
          <p className="text-sm text-muted-foreground mt-0.5">نظرة متعمقة على أداء ونشاط المجتمع.</p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {kpiCards.map(c => (
          <div key={c.label} className="p-3 rounded-xl bg-card border border-border space-y-2">
            <div className={cn("size-8 rounded-lg grid place-items-center", c.bg)}>
              <c.icon className={cn("size-4", c.color)} />
            </div>
            <div className="text-lg font-medium">{c.value}</div>
            <div className="text-[10px] text-muted-foreground">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Activity + Message Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><Activity className="size-3.5 text-muted-foreground" /> نشاط إضافي</h3>
          <div className="space-y-2.5">
            {extraMetrics.map(m => (
              <div key={m.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <m.icon className={cn("size-3.5", m.color)} />
                  <span className="text-xs text-muted-foreground">{m.label}</span>
                </div>
                <span className="text-xs font-medium">{m.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><BarChart3 className="size-3.5 text-muted-foreground" /> توزيع الرسائل</h3>
          <div className="space-y-2.5">
            {messageTypes.map(t => (
              <div key={t.label}>
                <div className="flex items-center justify-between text-[11px] mb-0.5">
                  <span className="text-muted-foreground">{t.label}</span>
                  <span className="font-medium">{t.value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${t.pct}%`, background: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Member Growth */}
      <Card>
        <h3 className="text-xs font-medium flex items-center gap-1.5"><TrendingUp className="size-3.5 text-muted-foreground" /> نمو الأعضاء (آخر 12 شهر)</h3>
        <div className="h-36 flex items-end gap-1.5 pt-2">
          {monthlyGrowth.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[8px] text-muted-foreground">{m.h}</span>
              <div className="w-full rounded-t-sm bg-primary/60 hover:bg-primary/80 transition-all min-h-[4px] cursor-pointer"
                style={{ height: `${m.h}%` }} />
              <span className="text-[8px] text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Daily + Top Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><Activity className="size-3.5 text-muted-foreground" /> النشاط اليومي</h3>
          <div className="h-24 flex items-end gap-[2px] pt-2">
            {hourlyActivity.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end">
                <div className="w-full rounded-t-sm bg-success/50 hover:bg-success/70 transition-all cursor-pointer"
                  style={{ height: `${h}%` }} />
                {i % 4 === 0 && <span className="text-[6px] text-muted-foreground mt-0.5">{i}</span>}
              </div>
            ))}
          </div>
          <div className="text-[9px] text-muted-foreground text-center">ساعة (UTC)</div>
        </Card>

        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><Hash className="size-3.5 text-muted-foreground" /> أكثر القنوات نشاطاً</h3>
          <div className="space-y-2.5 pt-1">
            {topChannels.map((ch, i) => {
              const max = Math.max(...topChannels.map(c => c.msgs));
              return (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[11px] w-14 truncate font-medium">{ch.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(ch.msgs / max) * 100}%`, background: ch.color }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground w-10 text-left tabular-nums">{ch.msgs.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Top Members + Heatmap + Events */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><Users className="size-3.5 text-muted-foreground" /> أكثر 5 أعضاء</h3>
          <div className="space-y-2">
            {topMembers.map((u, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="size-6 rounded-full grid place-items-center text-[8px] font-medium text-white shrink-0"
                  style={{ background: `linear-gradient(135deg, oklch(0.65 0.08 ${u.hue}), oklch(0.5 0.07 ${u.hue}))` }}>
                  {u.name.charAt(0)}
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-xs truncate">{u.name}</span>
                  <span className="text-[10px] text-muted-foreground tabular-nums">{u.msgs.toLocaleString()}</span>
                </div>
                <div className="w-16 h-1 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(u.msgs / topMembers[0].msgs) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><Zap className="size-3.5 text-muted-foreground" /> خريطة النشاط</h3>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 35 }).map((_, i) => {
              const intensity = Math.random();
              return (
                <div key={i} className="aspect-square rounded-sm cursor-pointer transition-all hover:scale-125"
                  style={{ background: intensity > 0.7 ? "#22c55e" : intensity > 0.4 ? "#22c55e66" : "#22c55e15" }}
                  title={`${Math.round(intensity * 100)}%`} />
              );
            })}
          </div>
          <div className="flex items-center gap-1.5 text-[8px] text-muted-foreground">
            <span>أقل</span>
            {["#22c55e15", "#22c55e33", "#22c55e66", "#22c55e99", "#22c55e"].map((c, i) => (
              <div key={i} className="size-3 rounded-sm" style={{ background: c }} />
            ))}
            <span>أكثر</span>
          </div>
        </Card>

        <Card>
          <h3 className="text-xs font-medium flex items-center gap-1.5"><Clock className="size-3.5 text-muted-foreground" /> آخر الأحداث</h3>
          <div className="space-y-2">
            {recentEvents.map((e, i) => (
              <div key={i} className="flex items-center gap-2 py-1 border-b border-border/50 last:border-0">
                <div className={cn("size-6 rounded-lg grid place-items-center", e.color.replace("text-", "bg-").replace("500", "500/10"))}>
                  <e.icon className={cn("size-3", e.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] truncate">{e.event}</div>
                </div>
                <span className="text-[9px] text-muted-foreground shrink-0">{e.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance */}
      <Card>
        <h3 className="text-xs font-medium flex items-center gap-1.5"><BarChart3 className="size-3.5 text-muted-foreground" /> أداء المجتمع</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {performance.map(m => (
            <div key={m.label} className="p-3 rounded-lg bg-background border border-border text-center">
              <div className="text-xl font-medium">{m.value}</div>
              <div className="text-[10px] text-muted-foreground mt-1">{m.label}</div>
              <div className={cn("text-[10px] font-medium mt-0.5", m.up ? "text-success" : "text-destructive")}>
                {m.change}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
