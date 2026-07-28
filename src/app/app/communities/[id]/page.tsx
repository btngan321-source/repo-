"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Hash, Volume2, Mic, Headphones, PhoneOff,
  Crown, Shield, User as UserIcon, Plus, X,
  ThumbsUp, ThumbsDown, MessageSquare, Share2,
  Flame, Clock, TrendingUp, Image as ImageIcon,
  Settings, Users, Info, ArrowLeft,
} from "lucide-react";
import { communityData, feedPosts, type RplPost } from "@/lib/ripple-data";
import { Avatar } from "@/components/ripple/Avatar";
import { Tag } from "@/components/ripple/Tag";
import { cn } from "@/lib/utils";

type Tab = "about" | "channels" | "members" | "settings";
type Sort = "new" | "hot" | "discuss";

const mockMembers = [
  { id: "m1", name: "ليلى الحسن", role: "admin", online: true },
  { id: "m2", name: "خالد المطيري", role: "moderator", online: true },
  { id: "m3", name: "نور العتيبي", role: "moderator", online: true },
  { id: "m4", name: "أحمد الشمري", role: "member", online: true },
  { id: "m5", name: "سارة الفهد", role: "member", online: true },
  { id: "m6", name: "محمد الدوسري", role: "member", online: true },
  { id: "m7", name: "فاطمة القحطاني", role: "member", online: false },
  { id: "m8", name: "عبدالله الغامدي", role: "member", online: false },
  { id: "m9", name: "ريم الخالدي", role: "member", online: true },
  { id: "m10", name: "يوسف العنزي", role: "member", online: false },
];

export default function CommunityRoom() {
  const { id } = useParams<{ id: string }>();
  const community = communityData[id];

  const [activeChannel, setActiveChannel] = useState<string>("");
  const [tab, setTab] = useState<Tab>("about");
  const [sort, setSort] = useState<Sort>("hot");

  useEffect(() => {
    if (community) {
      const textCh = community.channels.find(c => c.type === "text");
      if (textCh) setActiveChannel(textCh.id);
    }
  }, [community]);

  const channel = useMemo(() => {
    if (!community) return null;
    return community.channels.find(c => c.id === activeChannel) ?? community.channels[0];
  }, [community, activeChannel]);

  if (!community) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-bold mb-1">المجتمع غير موجود</div>
          <p className="text-sm text-muted-foreground">هذا المجتمع غير متاح أو تم حذفه.</p>
        </div>
      </div>
    );
  }

  const textChannels = community.channels.filter(c => c.type === "text");
  const voiceChannels = community.channels.filter(c => c.type === "voice");

  const tabs: { k: Tab; label: string; icon: typeof Info }[] = [
    { k: "about", label: "عن المجتمع", icon: Info },
    { k: "channels", label: "القنوات", icon: Hash },
    { k: "members", label: "الأعضاء", icon: Users },
    { k: "settings", label: "الإعدادات", icon: Settings },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Cover header */}
      <div className="relative h-28 bg-gradient-to-l from-primary/30 to-primary/5 border-b border-border">
        <div className="absolute inset-0 bg-card/40" />
      </div>

      <div className="px-6 -mt-10 relative">
        <div className="flex items-end gap-4">
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground border-4 border-background shadow-sm">
            {community.icon}
          </div>
          <div className="flex-1 min-w-0 pb-2">
            <h1 className="text-lg font-bold">k/{community.name}</h1>
            <p className="text-xs text-muted-foreground mt-0.5">{community.members.toLocaleString()} عضو · {community.onlineMembers} متصل الآن</p>
          </div>
          <div className="flex items-center gap-2 pb-2">
            <button className="h-9 px-4 rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:opacity-90 transition">
              انضمام
            </button>
            <button className="size-9 grid place-items-center rounded-lg border border-border text-muted-foreground hover:bg-accent transition">
              <Share2 className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mt-2 border-b border-border">
        <div className="flex gap-1">
          {tabs.map(t => {
            const Icon = t.icon;
            const active = tab === t.k;
            return (
              <button key={t.k} onClick={() => setTab(t.k)}
                className={cn("relative flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition", active ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
                <Icon className="size-4" />
                {t.label}
                {active && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === "about" && (
          <div className="px-6 py-6 max-w-3xl">
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div>
                <h2 className="text-sm font-semibold mb-2">الوصف</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  مجتمع لمطوّري الواجهات والخوادم في العالم العربي. نشارك المشاريع، الموارد، والنقاشات العميقة.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "أعضاء", value: community.members.toLocaleString() },
                  { label: "منشورات", value: "3,241" },
                  { label: "متصلون", value: community.onlineMembers.toString() },
                  { label: "المشرفون", value: "6" },
                ].map(s => (
                  <div key={s.label} className="rounded-lg border border-border bg-background p-3">
                    <div className="text-lg font-bold">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-2">القنوات</h3>
                <div className="flex flex-wrap gap-2">
                  {community.channels.map(ch => (
                    <span key={ch.id} className="inline-flex items-center gap-1.5 px-3 h-7 rounded-lg bg-background border border-border text-xs">
                      {ch.type === "text" ? <Hash className="size-3" /> : <Volume2 className="size-3" />}
                      {ch.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold">المنشورات</h2>
                <SortBar sort={sort} onChange={setSort} />
              </div>
              <div className="space-y-3">
                {feedPosts.map(p => <PostRow key={p.id} post={p} />)}
              </div>
            </div>
          </div>
        )}

        {tab === "channels" && (
          <div className="px-6 py-6 max-w-3xl space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">القنوات النصية</h3>
              <div className="space-y-1.5">
                {textChannels.map(ch => (
                  <div key={ch.id} className={cn("flex items-center gap-3 px-3 h-11 rounded-lg border transition", activeChannel === ch.id ? "border-primary/40 bg-accent" : "border-border bg-card hover:border-primary/30")}>
                    <Hash className="size-4 text-muted-foreground" />
                    <span className="flex-1 text-sm font-medium">{ch.name}</span>
                    {ch.unread && <span className="grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{ch.unread}</span>}
                    <button className="text-xs text-muted-foreground hover:text-foreground">دخول</button>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">القنوات الصوتية</h3>
              <div className="space-y-1.5">
                {voiceChannels.map(ch => (
                  <div key={ch.id} className="flex items-center gap-3 px-3 h-11 rounded-lg border border-border bg-card hover:border-primary/30 transition">
                    <Volume2 className="size-4 text-muted-foreground" />
                    <span className="flex-1 text-sm font-medium">{ch.name}</span>
                    <button className="text-xs text-muted-foreground hover:text-foreground">انضمام</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "members" && (
          <div className="px-6 py-6 max-w-3xl">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {mockMembers.map(m => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 hover:border-primary/40 transition">
                  <div className="relative">
                    <Avatar name={m.name} size={40} />
                    {m.online && <span className="absolute bottom-0 end-0 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-card" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{m.name}</div>
                    <RoleBadge role={m.role} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div className="px-6 py-6 max-w-3xl">
            <Link href={`/app/communities/${id}/settings`}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:opacity-90 transition">
              <Settings className="size-4" />
              فتح إعدادات المجتمع الكاملة
            </Link>
            <p className="text-xs text-muted-foreground mt-3">يحتوي على: الإعدادات العامة، القنوات، الأدوار، الأعضاء، المحتوى، الانضمام، الأتمتة، والإحصائيات.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SortBar({ sort, onChange }: { sort: Sort; onChange: (s: Sort) => void }) {
  const items = [
    { k: "new" as Sort, label: "الأحدث", icon: Clock },
    { k: "hot" as Sort, label: "الأكثر تفاعلاً", icon: Flame },
    { k: "discuss" as Sort, label: "النقاشات الساخنة", icon: TrendingUp },
  ];
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1">
      {items.map(t => {
        const Icon = t.icon;
        const active = sort === t.k;
        return (
          <button key={t.k} onClick={() => onChange(t.k)}
            className={cn("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition", active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent")}>
            <Icon className="size-3.5" />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function PostRow({ post }: { post: RplPost }) {
  const tagColors = ["primary", "success", "purple", "teal", "warning"] as const;
  return (
    <article className="group flex gap-3 rounded-xl border border-border bg-card p-3">
      <div className="order-last flex w-9 flex-col items-center gap-0.5 rounded-lg bg-card py-1.5">
        <button className="text-muted-foreground hover:text-success transition">
          <ThumbsUp className="h-4 w-4" />
        </button>
        <span className="text-xs font-bold tabular-nums">{post.votes}</span>
        <button className="text-muted-foreground hover:text-destructive transition">
          <ThumbsDown className="h-4 w-4" />
        </button>
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2 text-[11px] text-muted-foreground">
          <Avatar name={post.author} size={16} />
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.time}</span>
        </div>
        <h3 className="text-[15px] font-semibold leading-snug hover:text-primary cursor-pointer">
          {post.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
          {post.preview}
        </p>
        {post.image === "gradient" && (
          <div className="mt-2 h-32 w-full rounded-lg border border-border bg-card" />
        )}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {post.tags.slice(0, 3).map((t, i) => (
            <Tag key={t} color={tagColors[i]}>{t}</Tag>
          ))}
          <div className="ms-auto flex items-center gap-3 text-[11px] text-muted-foreground">
            <button className="flex items-center gap-1 hover:text-foreground">
              <MessageSquare className="h-3.5 w-3.5" /> {post.comments}
            </button>
            <button className="flex items-center gap-1 hover:text-foreground">
              <Share2 className="h-3.5 w-3.5" /> مشاركة
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function RoleBadge({ role }: { role: string }) {
  if (role === "admin") return <span className="inline-flex items-center gap-1 text-[10px] text-warning"><Crown className="h-3 w-3" /> مسؤول</span>;
  if (role === "moderator") return <span className="inline-flex items-center gap-1 text-[10px] text-primary"><Shield className="h-3 w-3" /> مشرف</span>;
  return <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground"><UserIcon className="h-3 w-3" /> عضو</span>;
}
