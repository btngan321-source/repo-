"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Search, Send, Paperclip, Smile, Plus, Phone, Video, Mic, ArrowLeft, Image as ImageIcon, X, Reply } from "lucide-react";
import { Avatar } from "@/components/ripple/Avatar";
import { cn } from "@/lib/utils";

type Msg = { id: string; me: boolean; name: string; text: string; time: string; kind?: "text" | "image" | "voice"; reactions?: { emoji: string; count: number }[] };

type Chat = { id: string; name: string; last: string; time: string; unread: number; online: boolean; group?: boolean };

const initialChats: Chat[] = [
  { id: "1", name: "ليلى سليم", last: "شكراً لك 🌸", time: "12:45", unread: 2, online: true },
  { id: "2", name: "فريق التصميم", last: "أحمد: تم رفع الملف", time: "11:20", unread: 0, online: false, group: true },
  { id: "3", name: "يوسف علي", last: "متى الاجتماع القادم؟", time: "10:05", unread: 1, online: true },
  { id: "4", name: "مطوّرو الويب", last: "سارة: تم تحديث الكود", time: "أمس", unread: 0, online: false, group: true },
  { id: "5", name: "منى حسن", last: "بالتوفيق!", time: "أمس", unread: 0, online: false },
  { id: "6", name: "خالد المنصور", last: "أرسلت لك الملف", time: "الاثنين", unread: 0, online: true },
];

const initialMsgs: Record<string, Msg[]> = {
  "1": [
    { id: "m1", me: false, name: "ليلى سليم", text: "مرحباً أحمد! كيف تسير المشاريع؟", time: "12:40" },
    { id: "m2", me: true, name: "", text: "❤️", time: "12:41", kind: "text" },
    { id: "m3", me: false, name: "ليلى سليم", text: "رائع. هل يمكنك مشاركة التصاميم؟", time: "12:42", reactions: [{ emoji: "❤️", count: 1 }] },
    { id: "m4", me: true, name: "", text: "أكيد، لحظة أرسلها لك", time: "12:43" },
    { id: "m5", me: false, name: "ليلى سليم", text: "شكراً لك 🌸", time: "12:45" },
  ],
  "2": [
    { id: "g1", me: false, name: "أحمد الشمري", text: "تم رفع الملف على Google Drive", time: "11:15" },
    { id: "g2", me: true, name: "", text: "ممتاز، راح أطلع عليه الحين", time: "11:18" },
    { id: "g3", me: false, name: "سارة الفهد", text: "أضفت تعليقاتي على التصميم الجديد", time: "11:20" },
  ],
  "3": [
    { id: "y1", me: false, name: "يوسف علي", text: "متى الاجتماع القادم؟", time: "10:05" },
    { id: "y2", me: true, name: "", text: "الخميس الساعة 8 🙂", time: "10:06" },
    { id: "y3", me: false, name: "يوسف علي", text: "حاضر، باشوفك فيه 👍", time: "10:07" },
  ],
  "4": [
    { id: "w1", me: false, name: "سارة محمود", text: "تم تحديث الكود على الـ main branch", time: "أمس" },
    { id: "w2", me: true, name: "", text: "تمام، راح أعمل review", time: "أمس" },
  ],
  "5": [
    { id: "mo1", me: true, name: "", text: "اختبار التوافق جاهز", time: "أمس" },
    { id: "mo2", me: false, name: "منى حسن", text: "بالتوفيق!", time: "أمس" },
  ],
  "6": [
    { id: "k1", me: false, name: "خالد المنصور", text: "أرسلت لك الملف", time: "الاثنين" },
  ],
};

const emojiRegex = /^[\p{Emoji}\p{Emoji_Presentation}\p{Emoji_Modifier}\u200d\uFE0F\s]*$/u;

function isOnlyEmoji(text: string): boolean {
  const stripped = text.replace(/\s/g, "");
  if (!stripped) return false;
  return emojiRegex.test(stripped) && stripped.length <= 6;
}

function getEmojiSize(count: number): string {
  if (count <= 2) return "text-5xl";
  if (count <= 4) return "text-4xl";
  return "text-3xl";
}

const waveformKeyframes = `
@keyframes waveform-bar {
  0%, 100% { transform: scaleY(0.3); }
  20% { transform: scaleY(1.1); }
  40% { transform: scaleY(0.5); }
  60% { transform: scaleY(1.3); }
  80% { transform: scaleY(0.4); }
}
`;

export default function Messages() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [active, setActive] = useState<string>("1");
  const [messages, setMessages] = useState<Record<string, Msg[]>>(initialMsgs);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [replyTo, setReplyTo] = useState<Msg | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const current = chats.find(c => c.id === active)!;
  const currentMsgs = messages[active] || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMsgs, active]);

  const filteredChats = useMemo(() => {
    if (!search.trim()) return chats;
    return chats.filter(c => c.name.includes(search) || c.last.includes(search));
  }, [chats, search]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: Msg = {
      id: "nm" + Date.now(),
      me: true,
      name: "",
      text: input.trim(),
      time: "الآن",
      kind: "text",
    };
    setMessages(prev => ({
      ...prev,
      [active]: [...(prev[active] || []), newMsg],
    }));
    setChats(prev => prev.map(c => c.id === active ? { ...c, last: input.trim(), time: "الآن" } : c));
    setInput("");
    setReplyTo(null);
  };

  return (
    <div className="flex flex-1 min-h-0 h-dvh">
      {/* Chat list */}
      <aside className="w-72 shrink-0 border-l border-border flex flex-col min-h-0 bg-card/20">
        <div className="shrink-0 p-3 border-b border-border space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">المحادثات</h2>
            <button className="size-7 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground">
              <Plus className="size-4" />
            </button>
          </div>
          <div className="relative">
            <Search className="size-3.5 absolute top-1/2 -translate-y-1/2 right-2.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="ابحث في المحادثات..."
              className="w-full h-8 pr-8 pl-3 text-xs bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-ring/30" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredChats.length === 0 ? (
            <div className="mt-8 text-center text-sm text-muted-foreground">لم يتم العثور على نتائج</div>
          ) : (
            filteredChats.map(c => (
              <button key={c.id} onClick={() => setActive(c.id)}
                className={cn("w-full flex items-center gap-3 px-3 h-14 text-right transition-colors", active === c.id ? "bg-accent" : "hover:bg-accent/50")}>
                <div className="relative shrink-0">
                  <Avatar name={c.name} size={36} />
                  {c.online && <span className="absolute bottom-0 left-0 size-2.5 rounded-full bg-success ring-2 ring-background" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium truncate">{c.name}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">{c.time}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground truncate">{c.last}</span>
                    {c.unread > 0 && <span className="text-[10px] font-medium bg-primary text-primary-foreground rounded-full min-w-4 h-4 px-1.5 grid place-items-center shrink-0">{c.unread}</span>}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Chat area */}
      <section className="flex-1 min-w-0 flex flex-col bg-background">
        {/* Header */}
        <div className="shrink-0 h-12 px-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Avatar name={current.name} size={32} />
            <div>
              <div className="text-sm font-medium">{current.name}</div>
              <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                {current.online ? <><span className="size-1.5 rounded-full bg-success" /> متصل الآن</> : "آخر ظهور قبل ساعة"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground hover:text-primary transition-colors">
              <Phone className="size-4" />
            </button>
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground hover:text-primary transition-colors">
              <Video className="size-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-2 bg-subtle/20">
          {currentMsgs.map((m, i) => {
            const emoji = isOnlyEmoji(m.text);
            const prev = currentMsgs[i - 1];
            const grouped = prev && prev.me === m.me;
            return (
              <div key={m.id} className={cn("group flex gap-2.5", m.me ? "justify-end" : "")}>
                {!m.me && (
                  <div className="w-7 shrink-0">
                    {!grouped && <Avatar name={m.name} size={28} />}
                  </div>
                )}
                <div className={cn("max-w-[70%] space-y-1", m.me && "items-end")}>
                  {!m.me && !grouped && (
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold">{m.name}</span>
                      <span className="text-[10px] text-muted-foreground">{m.time}</span>
                    </div>
                  )}
                  {grouped && m.me && <span className="block text-[10px] text-muted-foreground text-end px-1">{m.time}</span>}
                  {emoji ? (
                    <div className={getEmojiSize(m.text.replace(/\s/g, "").length)}>{m.text}</div>
                  ) : (
                    <div className={cn("px-3.5 py-2 rounded-2xl text-sm leading-relaxed",
                      m.me ? "bg-primary text-primary-foreground rounded-tl-md" : "bg-card border border-border rounded-tr-md")}>
                      {m.text}
                    </div>
                  )}
                  {!grouped && !m.me && <span className="block text-[10px] text-muted-foreground px-1">{m.time}</span>}
                  {m.reactions && m.reactions.length > 0 && (
                    <div className={cn("flex gap-1", m.me ? "justify-end" : "")}>
                      {m.reactions.map((r, j) => (
                        <div key={j} className="flex items-center gap-1 px-1.5 h-6 rounded-full bg-card border border-border shadow-sm text-xs">
                          <span>{r.emoji}</span>
                          <span className="text-[10px] text-muted-foreground font-medium">{r.count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <button onClick={() => setReplyTo(m)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity size-5 rounded hover:bg-accent grid place-items-center text-muted-foreground">
                    <Reply className="size-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reply preview */}
        {replyTo && (
          <div className="shrink-0 px-4 pt-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/50 border border-border text-sm">
              <div className="size-1 rounded-full bg-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium text-primary">{replyTo.me ? "أنت" : replyTo.name}</div>
                <div className="text-xs text-muted-foreground truncate">{replyTo.text}</div>
              </div>
              <button onClick={() => setReplyTo(null)} className="size-6 rounded hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <X className="size-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Input */}
        <div className="shrink-0 border-t border-border bg-background p-3">
          <div className="flex items-center gap-1.5">
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
              <Paperclip className="size-4" />
            </button>
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
              <ImageIcon className="size-4" />
            </button>
            <div className="flex-1 rounded-xl border border-border bg-card h-10 px-3 focus-within:ring-2 focus-within:ring-ring/30 transition-shadow flex items-center">
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder={`اكتب رسالة إلى ${current.name}...`}
                className="w-full bg-transparent border-none outline-none text-sm" />
            </div>
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
              <Smile className="size-4" />
            </button>
            {input.trim() ? (
              <button onClick={sendMessage}
                className="size-8 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 transition-opacity shrink-0">
                <Send className="size-4" />
              </button>
            ) : (
              <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <Mic className="size-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
