"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Hash, Volume2, Mic, Headphones, PhoneOff,
  Crown, Shield, User as UserIcon, Plus, X,
  ArrowBigUp, ArrowBigDown, MessageSquare, Share2,
  Flame, Clock, TrendingUp, Image as ImageIcon,
} from "lucide-react";
import { communityData, feedPosts, type RplPost } from "@/lib/ripple-data";
import { Avatar } from "@/components/ripple/Avatar";
import { Tag } from "@/components/ripple/Tag";

type Tab = "posts" | "members" | "about";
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
  const [tab, setTab] = useState<Tab>("posts");
  const [sort, setSort] = useState<Sort>("hot");
  const [creatingPost, setCreatingPost] = useState(false);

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
  const gradient = "bg-primary";

  return (
    <div className="flex-1 grid grid-cols-[280px_minmax(0,1fr)] min-h-0 gap-0.5 bg-background">
      {/* LEFT: channels sidebar */}
      <aside className="flex h-full flex-col border-s border-border bg-sidebar">
        <div className="border-b border-border p-3">
          <div className="flex items-center gap-3">
            <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${gradient} text-sm font-bold text-white`}>
              {community.icon}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">k/{community.name}</div>
              <div className="text-[11px] text-muted-foreground">
                {community.members.toLocaleString()} عضو ·{" "}
                <span className="text-success">{community.onlineMembers} متصل</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
          <ChannelSection title="القنوات النصية">
            {textChannels.map((ch) => {
              const active = ch.id === activeChannel;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannel(ch.id)}
                  className={`group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition ${
                    active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-card hover:text-foreground"
                  }`}
                >
                  <Hash className="h-4 w-4 shrink-0 opacity-70" />
                  <span className="flex-1 truncate text-start">{ch.name}</span>
                  {ch.unread ? (
                    <span className="grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                      {ch.unread}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </ChannelSection>

          <ChannelSection title="القنوات الصوتية">
            {voiceChannels.map((v) => (
              <div key={v.id}>
                <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-card hover:text-foreground transition">
                  <Volume2 className="h-4 w-4 shrink-0 opacity-70" />
                  <span className="flex-1 truncate text-start">{v.name}</span>
                </button>
              </div>
            ))}
          </ChannelSection>
        </div>

        <div className="border-t border-border p-2">
          <div className="flex items-center gap-2 rounded-md bg-card px-2 py-2 cursor-pointer">
            <span className="relative flex h-6 w-6 items-center justify-center">
              <Avatar name="يوسف" size={24} />
              <span className="absolute -bottom-0.5 -end-0.5 h-2 w-2 rounded-full bg-success ring-2 ring-sidebar" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-xs font-medium">متصل</div>
              <div className="truncate text-[10px] text-success">قيد التطوير</div>
            </div>
            <button title="كتم" className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:text-foreground hover:bg-card">
              <Mic className="h-3.5 w-3.5" />
            </button>
            <button title="صمّ السماعة" className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:text-foreground hover:bg-card">
              <Headphones className="h-3.5 w-3.5" />
            </button>
            <button title="قطع الاتصال" className="grid h-7 w-7 place-items-center rounded-md text-destructive hover:bg-destructive/15">
              <PhoneOff className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* CENTER: content */}
      <main className="flex h-full min-w-0 flex-col bg-background">
        <div className="flex items-center gap-4 border-b border-border px-6 py-4">
          <Hash className="h-5 w-5 text-muted-foreground" />
          <div className="min-w-0">
            <div className="truncate text-base font-semibold">{channel?.name ?? "عام"}</div>
            <div className="truncate text-xs text-muted-foreground">قناة النقاشات العامة</div>
          </div>
          <div className="ms-auto flex items-center gap-2">
            <button onClick={() => setCreatingPost(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
            >
              <Plus className="h-4 w-4" /> منشور جديد
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-b border-border px-6">
          {[
            { k: "posts" as Tab, label: "المنشورات" },
            { k: "members" as Tab, label: "الأعضاء" },
            { k: "about" as Tab, label: "حول" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`relative px-5 py-3 text-sm font-medium transition ${
                tab === t.k ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
              {tab === t.k && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === "posts" && (
            <>
              <SortBar sort={sort} onChange={setSort} />
              <div className="mt-4 space-y-3">
                {feedPosts.map((p) => (
                  <PostRow key={p.id} post={p} />
                ))}
              </div>
            </>
          )}

          {tab === "members" && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {mockMembers.map((m) => (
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
          )}

          {tab === "about" && (
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold mb-4">عن مجتمع {community.name}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                مجتمع لمطوّري الواجهات والخوادم في العالم العربي. نشارك المشاريع، الموارد، والنقاشات العميقة.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "أعضاء", value: community.members.toLocaleString() },
                  { label: "منشورات", value: "3,241" },
                  { label: "متصلون", value: community.onlineMembers.toString() },
                  { label: "المشرفون", value: "6" },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg border border-border bg-card p-3">
                    <div className="text-lg font-bold">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {creatingPost && (
        <CreatePostModal channel={channel?.name ?? "عام"} onClose={() => setCreatingPost(false)} />
      )}
    </div>
  );
}

function ChannelSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between px-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        <button className="grid h-4 w-4 place-items-center text-muted-foreground hover:text-foreground">
          <Plus className="h-3 w-3" />
        </button>
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function SortBar({ sort, onChange }: { sort: Sort; onChange: (s: Sort) => void }) {
  const items = [
    { k: "new", label: "الأحدث", icon: Clock },
    { k: "hot", label: "الأكثر تفاعلاً", icon: Flame },
    { k: "discuss", label: "المناقشات الساخنة", icon: TrendingUp },
  ] as const;
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1">
      {items.map((t) => {
        const Icon = t.icon;
        const active = sort === t.k;
        return (
          <button
            key={t.k}
            onClick={() => onChange(t.k)}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-card"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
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
          <ArrowBigUp className="h-4 w-4" />
        </button>
        <span className="text-xs font-bold tabular-nums">{post.votes}</span>
        <button className="text-muted-foreground hover:text-destructive transition">
          <ArrowBigDown className="h-4 w-4" />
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

function CreatePostModal({ channel, onClose }: { channel: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="w-full max-w-lg rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div>
            <div className="text-sm font-bold">منشور جديد</div>
            <div className="text-[11px] text-muted-foreground">في #{channel}</div>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-card hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={e => { e.preventDefault(); onClose(); }} className="space-y-3 p-5">
          <input placeholder="عنوان المنشور"
            className="h-10 w-full rounded-md border border-border bg-background/60 px-3 text-sm focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/25" />
          <textarea placeholder="ما الذي تريد مشاركته؟" rows={5}
            className="w-full resize-none rounded-md border border-border bg-background/60 p-3 text-sm focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/25" />
          <div className="flex flex-wrap gap-2">
            {["تقنية", "React", "تصميم", "AI"].map((t) => (
              <button key={t} type="button"
                className="rounded-full border border-border bg-card px-3 py-1 text-[11px] text-muted-foreground hover:text-primary transition">#{t}</button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2">
            <button type="button" className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs text-muted-foreground hover:bg-card">
              <ImageIcon className="h-3.5 w-3.5" /> صورة
            </button>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="h-9 rounded-md border border-border px-4 text-xs hover:bg-card">إلغاء</button>
              <button type="submit" className="h-9 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground">نشر</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
