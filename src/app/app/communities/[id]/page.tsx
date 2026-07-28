"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Hash, Volume2, Mic, Headphones, PhoneOff,
  Crown, Shield, User as UserIcon, Plus, X,
  Send, Search, Settings, Users, Info,
  ChevronLeft, Paperclip, Smile, Image as ImageIcon,
  Phone, Video, AtSign, Pin, Bell, Inbox,
} from "lucide-react";
import { communityData, getUser, currentUser } from "@/lib/ripple-data";
import { Avatar } from "@/components/ripple/Avatar";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  authorId: string;
  text: string;
  time: string;
  reactions?: { emoji: string; count: number }[];
};

const channelMessages: Record<string, ChatMessage[]> = {
  "ch-general": [
    { id: "m1", authorId: "u1", text: "مرحبا بالجميع! كيف حالكم اليوم؟", time: "10:30 ص", reactions: [{ emoji: "👋", count: 3 }] },
    { id: "m2", authorId: "u2", text: "تمام، شغال على مشروع جديد باستخدام Next.js 15", time: "10:32 ص" },
    { id: "m3", authorId: "me", text: "ممتاز! أنا بعد أشتغل على Next.js، أي مساعدة أنا حاضر", time: "10:35 ص", reactions: [{ emoji: "❤️", count: 2 }] },
    { id: "m4", authorId: "u3", text: "شباب، أحد جرب الـ Server Components الجديدة؟", time: "10:38 ص" },
    { id: "m5", authorId: "u4", text: "إيه جربتها، ممتازة جداً خاصة مع streaming", time: "10:40 ص" },
    { id: "m6", authorId: "u1", text: "أنصح الكل يقرأ documentation الجديد، فيه تحديثات كثيرة", time: "10:42 ص" },
  ],
  "ch-devs": [
    { id: "d1", authorId: "u2", text: "نشرت مقال جديد عن أداء React 19، حاب أسمع آراءكم", time: "9:15 ص", reactions: [{ emoji: "🔥", count: 5 }] },
    { id: "d2", authorId: "me", text: "قرأته، ممتاز! خاصة الجزء المتعلق بـ concurrent features", time: "9:20 ص" },
    { id: "d3", authorId: "u5", text: "عندي سؤال: متى أستخدم Server Actions vs API Routes؟", time: "9:25 ص" },
    { id: "d4", authorId: "u4", text: "Server Actions لما تكون البيانات مرتبطة بالـ UI، API Routes لما تحتاج endpoint مستقل", time: "9:28 ص", reactions: [{ emoji: "👍", count: 4 }] },
  ],
  "ch-design": [
    { id: "s1", authorId: "u3", text: "صممت mockup جديد للواجهة، شاركوني رأيكم", time: "أمس" },
    { id: "s2", authorId: "u1", text: "التصميم جميل لكن يحتاج تحسين في contrast", time: "أمس" },
    { id: "s3", authorId: "me", text: "أتفق، وأقترح تزيد spacing في الـ cards", time: "أمس", reactions: [{ emoji: "💯", count: 3 }] },
  ],
  "ch-jobs": [
    { id: "j1", authorId: "u6", text: "شركة في الرياض تبحث عن Senior Frontend Developer، دوام عن بعد، الراتب ممتاز", time: "منذ يومين", reactions: [{ emoji: "🚀", count: 8 }] },
    { id: "j2", authorId: "u2", text: "أرسل لي التفاصيل لو سمحت", time: "منذ يومين" },
  ],
  "ch-welcome": [
    { id: "w1", authorId: "u1", text: "أهلا وسهلا بكل الأعضاء الجدد! 🎉", time: "منذ أسبوع", reactions: [{ emoji: "🎉", count: 12 }] },
  ],
};

const mockMembers = [
  { id: "u1", name: "ليلى سليم", role: "admin", online: true },
  { id: "u2", name: "يوسف علي", role: "moderator", online: true },
  { id: "u3", name: "سارة محمود", role: "moderator", online: true },
  { id: "u4", name: "نورة", role: "member", online: true },
  { id: "u5", name: "خالد المنصور", role: "member", online: true },
  { id: "u6", name: "منى حسن", role: "member", online: false },
  { id: "me", name: "أحمد المنصور", role: "member", online: true },
];

const voiceParticipants: Record<string, { id: string; name: string; muted: boolean; speaking: boolean }[]> = {
  "vc-lounge": [
    { id: "u1", name: "ليلى سليم", muted: false, speaking: true },
    { id: "u2", name: "يوسف علي", muted: true, speaking: false },
    { id: "u4", name: "نورة", muted: false, speaking: false },
  ],
  "vc-meet": [
    { id: "u3", name: "سارة محمود", muted: false, speaking: true },
  ],
};

export default function CommunityRoom() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const community = communityData[id];

  const [activeChannel, setActiveChannel] = useState<string>("");
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({});
  const [input, setInput] = useState("");
  const [showMembers, setShowMembers] = useState(true);
  const [joinedVoice, setJoinedVoice] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (community) {
      const textCh = community.channels.find(c => c.type === "text");
      if (textCh) setActiveChannel(textCh.id);
      setMessages(channelMessages);
    }
  }, [community]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeChannel]);

  const channel = useMemo(() => {
    if (!community) return null;
    return community.channels.find(c => c.id === activeChannel) ?? null;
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

  const grouped = useMemo(() => {
    const groups: Record<string, typeof community.channels> = {};
    community.channels.forEach(ch => {
      if (!groups[ch.group]) groups[ch.group] = [];
      groups[ch.group].push(ch);
    });
    return groups;
  }, [community]);

  const channelMsgs = activeChannel ? (messages[activeChannel] || []) : [];
  const voiceUsers = joinedVoice ? (voiceParticipants[joinedVoice] || []) : [];

  const sendMessage = () => {
    if (!input.trim() || !activeChannel) return;
    const newMsg: ChatMessage = {
      id: "nm" + Date.now(),
      authorId: "me",
      text: input.trim(),
      time: "الآن",
    };
    setMessages(prev => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), newMsg],
    }));
    setInput("");
  };

  return (
    <div className="flex-1 flex min-h-0">
      {/* Channel sidebar */}
      <aside className="w-60 shrink-0 border-l border-border bg-card/30 flex flex-col min-h-0">
        <button onClick={() => router.push("/app/communities")}
          className="shrink-0 h-12 px-4 flex items-center gap-2 border-b border-border hover:bg-accent transition-colors">
          <ChevronLeft className="size-4 text-muted-foreground" />
          <div className="flex-1 text-right min-w-0">
            <div className="text-sm font-semibold truncate">{community.name}</div>
            <div className="text-[10px] text-muted-foreground">{community.members.toLocaleString()} عضو</div>
          </div>
        </button>

        <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
          {Object.entries(grouped).map(([group, channels]) => (
            <div key={group}>
              <div className="px-2 mb-1 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{group}</span>
                <button className="size-4 rounded grid place-items-center text-muted-foreground hover:text-foreground hover:bg-accent">
                  <Plus className="size-3" />
                </button>
              </div>
              <div className="space-y-0.5">
                {channels.map(ch => {
                  const isActive = activeChannel === ch.id;
                  const Icon = ch.type === "text" ? Hash : Volume2;
                  return (
                    <button key={ch.id} onClick={() => { setActiveChannel(ch.id); setJoinedVoice(null); }}
                      className={cn("w-full flex items-center gap-2 px-2 h-8 rounded-md text-sm transition-colors group",
                        isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground")}>
                      <Icon className="size-4 shrink-0 opacity-60" />
                      <span className="flex-1 text-right truncate">{ch.name}</span>
                      {ch.unread && <span className="size-2 rounded-full bg-primary shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Voice status */}
        {joinedVoice && (
          <div className="shrink-0 border-t border-border bg-background/50 p-2 space-y-1">
            <div className="flex items-center gap-2 px-1">
              <Volume2 className="size-3.5 text-success" />
              <span className="text-[11px] font-medium truncate">{community.channels.find(c => c.id === joinedVoice)?.name}</span>
              <button onClick={() => setJoinedVoice(null)} className="mr-auto size-6 rounded grid place-items-center text-muted-foreground hover:text-destructive hover:bg-accent">
                <PhoneOff className="size-3.5" />
              </button>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {voiceUsers.map(u => (
                <div key={u.id} className="flex items-center gap-1 px-1.5 h-6 rounded bg-card border border-border">
                  <div className="size-4 rounded-full bg-accent grid place-items-center text-[8px] font-bold">{u.name.charAt(0)}</div>
                  {u.muted ? <Mic className="size-2.5 text-muted-foreground" /> : <Volume2 className="size-2.5 text-success" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* User bar */}
        <div className="shrink-0 border-t border-border bg-background/50 px-2 py-2 flex items-center gap-2">
          <Avatar name={currentUser.name} size={28} />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium truncate">{currentUser.name}</div>
            <div className="text-[10px] text-success">● متصل</div>
          </div>
          <button className="size-7 rounded grid place-items-center text-muted-foreground hover:bg-accent hover:text-foreground">
            <Settings className="size-3.5" />
          </button>
        </div>
      </aside>

      {/* Main chat / voice area */}
      {channel ? (
        channel.type === "text" ? (
          <section className="flex-1 min-w-0 flex flex-col bg-background">
            {/* Channel header */}
            <div className="shrink-0 h-12 px-4 border-b border-border flex items-center justify-between bg-card/20">
              <div className="flex items-center gap-2">
                <Hash className="size-5 text-muted-foreground" />
                <span className="text-sm font-semibold">{channel.name}</span>
                <span className="text-muted-foreground/30">|</span>
                <span className="text-xs text-muted-foreground hidden sm:inline">قناة للنقاشات العامة</span>
              </div>
              <div className="flex items-center gap-1">
                <button className="size-7 rounded grid place-items-center text-muted-foreground hover:bg-accent hover:text-foreground">
                  <Pin className="size-4" />
                </button>
                <button className="size-7 rounded grid place-items-center text-muted-foreground hover:bg-accent hover:text-foreground">
                  <Bell className="size-4" />
                </button>
                <button onClick={() => setShowMembers(s => !s)}
                  className={cn("size-7 rounded grid place-items-center transition-colors", showMembers ? "text-primary bg-accent" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
                  <Users className="size-4" />
                </button>
                <Link href={`/app/communities/${id}/settings`}
                  className="size-7 rounded grid place-items-center text-muted-foreground hover:bg-accent hover:text-foreground">
                  <Settings className="size-4" />
                </Link>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              <div className="text-center py-4">
                <div className="inline-grid size-12 place-items-center rounded-2xl bg-primary/10 mb-2">
                  <Hash className="size-6 text-primary" />
                </div>
                <div className="text-sm font-semibold">أهلاً بك في #{channel.name}</div>
                <div className="text-xs text-muted-foreground mt-1">بداية القناة · {community.onlineMembers} متصل الآن</div>
              </div>
              {channelMsgs.map((m, i) => {
                const author = getUser(m.authorId);
                const prevMsg = channelMsgs[i - 1];
                const grouped = prevMsg && prevMsg.authorId === m.authorId;
                return (
                  <div key={m.id} className={cn("group flex gap-3 px-2 py-0.5 rounded-lg hover:bg-accent/30 transition-colors", grouped ? "mt-0.5" : "mt-3")}>
                    <div className="w-10 shrink-0 flex justify-end">
                      {!grouped && <Avatar name={author?.name || "?"} size={36} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      {!grouped && (
                        <div className="flex items-baseline gap-2 mb-0.5">
                          <span className="text-sm font-semibold">{author?.name || "غير معروف"}</span>
                          <span className="text-[10px] text-muted-foreground">{m.time}</span>
                        </div>
                      )}
                      <p className="text-sm leading-relaxed text-foreground/90">{m.text}</p>
                      {m.reactions && m.reactions.length > 0 && (
                        <div className="flex gap-1 mt-1">
                          {m.reactions.map((r, j) => (
                            <button key={j} className="flex items-center gap-1 px-1.5 h-5 rounded-full bg-primary/10 border border-primary/20 text-[11px] hover:bg-primary/20 transition">
                              <span>{r.emoji}</span>
                              <span className="text-primary font-medium">{r.count}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input */}
            <div className="shrink-0 px-4 pb-4 pt-1">
              <div className="flex items-center gap-2 bg-card border border-border rounded-xl h-11 px-3 focus-within:ring-2 focus-within:ring-ring/30 transition-shadow">
                <button className="size-7 rounded grid place-items-center text-muted-foreground hover:text-foreground shrink-0">
                  <Plus className="size-4" />
                </button>
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                  placeholder={`اكتب رسالة في #${channel.name}...`}
                  className="flex-1 bg-transparent border-none outline-none text-sm" />
                <button className="size-7 rounded grid place-items-center text-muted-foreground hover:text-foreground shrink-0">
                  <ImageIcon className="size-4" />
                </button>
                <button className="size-7 rounded grid place-items-center text-muted-foreground hover:text-foreground shrink-0">
                  <Paperclip className="size-4" />
                </button>
                <button className="size-7 rounded grid place-items-center text-muted-foreground hover:text-foreground shrink-0">
                  <Smile className="size-4" />
                </button>
                <button onClick={sendMessage}
                  className={cn("size-7 rounded grid place-items-center shrink-0 transition", input.trim() ? "bg-primary text-primary-foreground hover:opacity-90" : "text-muted-foreground")}>
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="flex-1 min-w-0 flex flex-col bg-background">
            <div className="shrink-0 h-12 px-4 border-b border-border flex items-center gap-2 bg-card/20">
              <Volume2 className="size-5 text-muted-foreground" />
              <span className="text-sm font-semibold">{channel.name}</span>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-6 p-8">
              <div className="grid size-16 place-items-center rounded-2xl bg-primary/10">
                <Headphones className="size-8 text-primary" />
              </div>
              <div className="text-center">
                <h2 className="text-base font-semibold">#{channel.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">قناة صوتية · {voiceParticipants[channel.id]?.length || 0} مشارك</p>
              </div>
              {joinedVoice === channel.id ? (
                <div className="w-full max-w-md space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {voiceUsers.map(u => (
                      <div key={u.id} className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border bg-card transition", u.speaking ? "border-success/40 ring-2 ring-success/20" : "border-border")}>
                        <div className="relative">
                          <Avatar name={u.name} size={56} />
                          {u.speaking && <span className="absolute inset-0 rounded-full ring-2 ring-success animate-pulse" />}
                        </div>
                        <span className="text-xs font-medium truncate max-w-full">{u.name}</span>
                        {u.muted ? <Mic className="size-3.5 text-muted-foreground" /> : <Volume2 className="size-3.5 text-success" />}
                      </div>
                    ))}
                    <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-border bg-card/50">
                      <Avatar name={currentUser.name} size={56} />
                      <span className="text-xs font-medium">أنت</span>
                      <Mic className="size-3.5 text-success" />
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <button className="size-11 rounded-full bg-card border border-border grid place-items-center text-muted-foreground hover:text-foreground hover:bg-accent transition">
                      <Mic className="size-5" />
                    </button>
                    <button className="size-11 rounded-full bg-card border border-border grid place-items-center text-muted-foreground hover:text-foreground hover:bg-accent transition">
                      <Headphones className="size-5" />
                    </button>
                    <button onClick={() => setJoinedVoice(null)}
                      className="h-11 px-5 rounded-full bg-destructive text-destructive-foreground grid place-items-center text-sm font-medium hover:opacity-90 transition">
                      <PhoneOff className="size-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setJoinedVoice(channel.id)}
                  className="h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition flex items-center gap-2">
                  <Phone className="size-4" />
                  انضمام للمكالمة
                </button>
              )}
            </div>
          </section>
        )
      ) : (
        <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground">اختر قناة للبدء</div>
      )}

      {/* Members sidebar */}
      {showMembers && (
        <aside className="w-56 shrink-0 border-r border-border bg-card/30 hidden md:flex flex-col min-h-0">
          <div className="shrink-0 h-12 px-4 border-b border-border flex items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">الأعضاء — {mockMembers.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto px-2 py-3 space-y-3">
            {[
              { role: "admin", label: "المسؤولون" },
              { role: "moderator", label: "المشرفون" },
              { role: "member", label: "الأعضاء" },
            ].map(cat => {
              const list = mockMembers.filter(m => m.role === cat.role);
              if (list.length === 0) return null;
              return (
                <div key={cat.role}>
                  <div className="px-2 mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {cat.label} — {list.length}
                  </div>
                  <div className="space-y-0.5">
                    {list.map(m => (
                      <div key={m.id} className="flex items-center gap-2 px-2 h-9 rounded-md hover:bg-accent/50 transition-colors cursor-pointer">
                        <div className="relative">
                          <Avatar name={m.name} size={28} />
                          <span className={cn("absolute bottom-0 left-0 size-2.5 rounded-full ring-2 ring-card", m.online ? "bg-success" : "bg-muted-foreground/40")} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-medium truncate">{m.name}</span>
                            {m.role === "admin" && <Crown className="size-3 text-warning shrink-0" />}
                            {m.role === "moderator" && <Shield className="size-3 text-primary shrink-0" />}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      )}
    </div>
  );
}
