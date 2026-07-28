"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Users, Ban, Crown, Shield, Star, X, RotateCcw, Search,
  ChevronDown, UserMinus, UserCheck, Calendar, MessageSquare,
  Hash, Mic,
} from "lucide-react";
import { api } from "../shared";

const memberData = [
  { name: "أحمد المنصور", role: "مالك", online: true, avatarHue: 40, xp: 28400, level: 42, joinDate: "2024-01-15", msgCount: 12540 },
  { name: "ليلى الأنصاري", role: "مشرف", online: true, avatarHue: 210, xp: 18200, level: 31, joinDate: "2024-03-02", msgCount: 8720 },
  { name: "يوسف الحاج", role: "مشرف", online: true, avatarHue: 30, xp: 15400, level: 27, joinDate: "2024-03-10", msgCount: 6430 },
  { name: "مريم قاسم", role: "مشرف محتوى", online: true, avatarHue: 320, xp: 9200, level: 18, joinDate: "2024-06-22", msgCount: 4130 },
  { name: "أحمد الفهد", role: "عضو", online: false, avatarHue: 150, xp: 5400, level: 11, joinDate: "2024-08-14", msgCount: 2150 },
  { name: "نور صبري", role: "عضو", online: true, avatarHue: 260, xp: 2100, level: 5, joinDate: "2024-11-05", msgCount: 980 },
  { name: "خالد التميمي", role: "عضو", online: false, avatarHue: 10, xp: 800, level: 2, joinDate: "2025-01-20", msgCount: 340 },
];

const roleIcons: Record<string, typeof Crown> = { مالك: Crown, مشرف: Shield };
const roleColors: Record<string, string> = { مالك: "#38bdf8", مشرف: "#22c55e", "مشرف محتوى": "#a855f7", عضو: "#6b7280" };
const roles = Object.keys(roleColors);

const permSummary = [
  { icon: MessageSquare, label: "الرسائل", desc: "إرسال، قراءة، إدارة" },
  { icon: Mic, label: "الصوتي", desc: "اتصال، تحدث، كتم" },
  { icon: Hash, label: "القنوات", desc: "إدارة القناة" },
];

function MembersList({ communityId }: { communityId: string }) {
  const [sortBy, setSortBy] = useState<"xp" | "name">("xp");
  const [search, setSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState<typeof memberData[number] | null>(null);

  const filtered = memberData
    .filter((m) => m.name.includes(search))
    .sort((a, b) => (sortBy === "xp" ? b.xp - a.xp : a.name.localeCompare(b.name)));

  return (
    <div className="space-y-3">
      {/* Search + Sort */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="بحث..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 w-full rounded-lg border border-border bg-background pr-7 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "xp" | "name")}
          className="h-8 rounded-lg border border-border bg-background px-2 text-xs outline-none focus:ring-2 focus:ring-ring/30">
          <option value="xp">حسب الخبرة</option>
          <option value="name">حسب الاسم</option>
        </select>
      </div>

      {/* Members */}
      <div className="space-y-1">
        {filtered.map((m) => {
          const RoleIcon = roleIcons[m.role] || null;
          const maxXp = Math.max(...memberData.map((x) => x.xp));
          const xpPercent = (m.xp / maxXp) * 100;
          return (
            <div key={m.name} onClick={() => setSelectedMember(m)}
              className="group flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-accent/30 transition-colors cursor-pointer">
              <div className="size-8 shrink-0 rounded-full grid place-items-center text-[10px] font-medium text-white relative"
                style={{
                  background: `linear-gradient(135deg, oklch(0.6 ${m.avatarHue * 0.004} ${m.avatarHue}), oklch(0.4 ${m.avatarHue * 0.004} ${(m.avatarHue + 60) % 360}))`,
                }}>
                {m.name.charAt(0)}
                <span className={cn("absolute -bottom-0.5 -left-0.5 size-2 rounded-full border-2 border-card", m.online ? "bg-emerald-500" : "bg-muted-foreground/40")} />
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span className="truncate text-xs font-medium">{m.name}</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground shrink-0">
                <span className="inline-block size-1.5 shrink-0 rounded-full" style={{ backgroundColor: roleColors[m.role] }} />
                {RoleIcon && <RoleIcon className="size-3" style={{ color: roleColors[m.role] }} />}
                <span className="hidden sm:inline" style={{ color: roleColors[m.role] }}>{m.role}</span>
                <span className="hidden sm:inline">·</span>
                <Star className="size-2.5 text-amber-500" />
                <span className="font-medium text-amber-600 tabular-nums">{m.level}</span>
                <div className="h-1 w-16 rounded-full bg-muted hidden sm:block">
                  <div className="h-1 rounded-full bg-amber-500 transition-all" style={{ width: `${xpPercent}%` }} />
                </div>
                <span className="tabular-nums text-muted-foreground text-[10px]">{m.xp.toLocaleString("ar-SA")}</span>
              </div>
              <div className="flex overflow-hidden transition-all duration-200">
                <select defaultValue={m.role} onClick={e => e.stopPropagation()}
                  className="w-0 group-hover:w-20 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 h-7 rounded-lg border border-border bg-background px-1.5 text-[11px] outline-none focus:ring-2 focus:ring-ring/30 shrink-0">
                  {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <button onClick={e => e.stopPropagation()}
                  className="w-0 group-hover:w-7 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 size-7 rounded-lg hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive shrink-0">
                  <UserMinus className="size-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Member Info Panel */}
      {selectedMember && (
        <>
          <div className="fixed inset-0 z-20 bg-black/20" onClick={() => setSelectedMember(null)} />
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[360px] bg-card border border-border rounded-lg shadow-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="size-10 rounded-full grid place-items-center text-sm font-medium text-white relative shrink-0"
                  style={{
                    background: `linear-gradient(135deg, oklch(0.6 ${selectedMember.avatarHue * 0.004} ${selectedMember.avatarHue}), oklch(0.4 ${selectedMember.avatarHue * 0.004} ${(selectedMember.avatarHue + 60) % 360}))`,
                  }}>
                  {selectedMember.name.charAt(0)}
                  <span className={cn("absolute -bottom-0.5 -left-0.5 size-2.5 rounded-full border-2 border-card", selectedMember.online ? "bg-emerald-500" : "bg-muted-foreground/40")} />
                </div>
                <div>
                  <div className="text-sm font-medium">{selectedMember.name}</div>
                  <div className="flex items-center gap-1 text-[11px]">
                    <span className="inline-block size-1.5 rounded-full" style={{ backgroundColor: roleColors[selectedMember.role] }} />
                    <span style={{ color: roleColors[selectedMember.role] }}>{selectedMember.role}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedMember(null)} className="size-6 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground">
                <X className="size-3" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-border p-2 text-center">
                <Calendar className="size-3 mx-auto text-muted-foreground" />
                <div className="text-[10px] font-medium mt-0.5">{selectedMember.joinDate}</div>
                <div className="text-[9px] text-muted-foreground">تاريخ الانضمام</div>
              </div>
              <div className="rounded-lg border border-border p-2 text-center">
                <MessageSquare className="size-3 mx-auto text-muted-foreground" />
                <div className="text-[10px] font-medium mt-0.5 tabular-nums">{selectedMember.msgCount.toLocaleString("ar-SA")}</div>
                <div className="text-[9px] text-muted-foreground">الرسائل</div>
              </div>
              <div className="rounded-lg border border-border p-2 text-center">
                <Star className="size-3 mx-auto text-amber-500" />
                <div className="text-[10px] font-medium mt-0.5 tabular-nums">{selectedMember.xp.toLocaleString("ar-SA")}</div>
                <div className="text-[9px] text-muted-foreground">الخبرة</div>
              </div>
            </div>

            {/* XP Bar */}
            <div>
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="text-muted-foreground">المستوى {selectedMember.level}</span>
                <span className="text-muted-foreground tabular-nums">{Math.round((selectedMember.xp / Math.max(...memberData.map(x => x.xp))) * 100)}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted">
                <div className="h-1.5 rounded-full bg-amber-500 transition-all" style={{ width: `${(selectedMember.xp / Math.max(...memberData.map(x => x.xp))) * 100}%` }} />
              </div>
            </div>

            {/* Permissions Summary */}
            <div>
              <div className="text-[10px] font-medium text-muted-foreground mb-1">الصلاحيات العامة</div>
              <div className="space-y-0.5">
                {permSummary.map(p => (
                  <div key={p.label} className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-accent/20 transition-colors">
                    <p.icon className="size-2.5 text-muted-foreground" />
                    <span className="text-[11px]">{p.label}</span>
                    <span className="text-[9px] text-muted-foreground mr-auto">{p.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function BansList({ communityId }: { communityId: string }) {
  const [bans, setBans] = useState<{ userId: string; reason: string; bannedBy: string; date: string }[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api(`/api/servers/${communityId}/bans`).then(setBans).finally(() => setLoading(false));
  }, [communityId]);

  const handleUnban = async (userId: string) => {
    await api(`/api/servers/${communityId}/members/${userId}/unban`, { method: "POST" });
    setBans((prev) => (prev ? prev.filter((b) => b.userId !== userId) : prev));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8 text-muted-foreground">
        <RotateCcw className="size-4 animate-spin" />
        <span className="mr-2 text-xs">جاري التحميل...</span>
      </div>
    );
  }

  if (!bans || bans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-8 text-muted-foreground">
        <Ban className="size-8" />
        <p className="text-xs">لا يوجد أعضاء محظورون حالياً.</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {bans.map((b, i) => (
        <div key={i}
          className="group flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-accent/30 transition-colors">
          <div className="size-8 shrink-0 rounded-full grid place-items-center text-xs font-medium text-white bg-destructive/80">
            {b.userId.charAt(0).toUpperCase()}
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-xs font-medium" dir="ltr">{b.userId}</span>
            <span className="truncate text-[10px] text-muted-foreground">{b.reason}</span>
          </div>
          <div className="hidden text-[10px] text-muted-foreground sm:block text-left">
            <div>{b.bannedBy}</div>
            <div>{b.date}</div>
          </div>
          <button onClick={() => handleUnban(b.userId)}
            className="h-7 px-3 rounded-lg border border-border text-[11px] text-muted-foreground hover:bg-success/10 hover:text-success transition-colors flex items-center gap-1">
            <RotateCcw className="size-3" />
            فك الحظر
          </button>
        </div>
      ))}
    </div>
  );
}

export default function MembersSection({ communityId }: { communityId: string }) {
  const [tab, setTab] = useState("members");

  const tabs = [
    { id: "members", label: "الأعضاء", icon: Users },
    { id: "bans", label: "المحظورون", icon: Ban },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Users className="size-6 text-primary" />
        <div>
          <h2 className="text-2xl font-medium">الأعضاء</h2>
          <p className="text-sm text-muted-foreground mt-0.5">إدارة الأعضاء والرتب والمحظورين</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1">
        {tabs.map((t) => {
          const TI = t.icon;
          return (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={cn("h-8 px-3 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors",
                tab === t.id ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/50")}>
              <TI className="size-3.5" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === "members" && <MembersList communityId={communityId} />}
      {tab === "bans" && <BansList communityId={communityId} />}
    </div>
  );
}
