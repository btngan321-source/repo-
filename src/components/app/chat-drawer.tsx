"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Send, Paperclip, Smile, Image as ImageIcon, FileText, Mic, Play, X, Reply, ExternalLink, MessageSquare } from "lucide-react";

const waveformKeyframes = `
@keyframes waveform-bar {
  0%, 100% { transform: scaleY(0.3); }
  20% { transform: scaleY(1.1); }
  40% { transform: scaleY(0.5); }
  60% { transform: scaleY(1.3); }
  80% { transform: scaleY(0.4); }
}
`;

const chats = [
  { id: 1, name: "ليلى سليم", last: "شكراً لك 🌸", time: "12:45", unread: 2, online: true },
  { id: 2, name: "فريق التصميم", last: "أحمد: تم رفع الملف", time: "11:20", unread: 0, group: true },
  { id: 3, name: "يوسف علي", last: "متى الاجتماع القادم؟", time: "10:05", unread: 1, online: true },
  { id: 4, name: "مطوّرو الويب", last: "سارة: تم تحديث الكود", time: "أمس", unread: 0, group: true },
  { id: 5, name: "منى حسن", last: "بالتوفيق!", time: "أمس", unread: 0 },
];

const emojiRegex = /^[\p{Emoji}\p{Emoji_Presentation}\p{Emoji_Modifier}\u200d\uFE0F]*$/u;

function isOnlyEmoji(text: string): boolean {
  const stripped = text.replace(/\s/g, "");
  if (!stripped) return false;
  return emojiRegex.test(stripped);
}

type MsgData = { me: boolean; name: string; text: string; time: string; kind?: string; reactions?: { emoji: string; count: number }[] };

const msgData: Record<number, MsgData[]> = {
  1: [
    { me: false, name: "ليلى سليم", text: "مرحباً أحمد! كيف تسير المشاريع؟", time: "12:40" },
    { me: true, name: "", text: "❤️", time: "12:41", kind: "emoji" },
    { me: false, name: "ليلى سليم", text: "رائع. هل يمكنك مشاركة التصاميم؟", time: "12:42", reactions: [{ emoji: "❤️", count: 1 }] },
    { me: true, name: "", text: "", time: "12:43", kind: "image" },
    { me: false, name: "ليلى سليم", text: "", time: "12:44", kind: "voice", reactions: [{ emoji: "❤️", count: 2 }] },
    { me: false, name: "ليلى سليم", text: "شكراً لك 🌸", time: "12:45" },
  ],
  3: [
    { me: false, name: "يوسف علي", text: "متى الاجتماع القادم؟", time: "10:05" },
    { me: true, name: "", text: "الخميس الساعة 8 🙂", time: "10:06" },
    { me: false, name: "يوسف علي", text: "حاضر، باشوفك فيه 👍", time: "10:07" },
  ],
};

function getEmojiSize(count: number): string {
  if (count <= 1) return "text-5xl";
  if (count <= 3) return "text-4xl";
  if (count <= 5) return "text-3xl";
  return "text-2xl";
}

export function ChatDrawer({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState<number | null>(null);
  const [replyTo, setReplyTo] = useState<MsgData | null>(null);
  const [input, setInput] = useState("");

  const current = active ? chats.find((c) => c.id === active) : null;
  const messages = active ? (msgData[active] ?? []) : [];

  return (
    <div className="fixed bottom-0 left-4 z-50 w-80 md:w-96 h-[520px] bg-background border border-border rounded-t-xl shadow-xl flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 h-11 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">المحادثات</span>
        </div>
        <div className="flex items-center gap-1">
          <Link
            href="/app/messages"
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
            title="فتح المحادثات كاملة"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {active === null ? (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="p-3 border-b border-border">
            <div className="relative">
              <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <input
                className="h-8 w-full rounded-lg border border-border bg-background pr-8 pl-3 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
                placeholder="ابحث في المحادثات..."
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {chats.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className="w-full flex items-center gap-3 p-2.5 rounded-lg text-right transition-colors hover:bg-accent/50"
              >
                <div className="relative shrink-0">
                  <div className="size-9 rounded-full bg-accent grid place-items-center text-sm font-medium">
                    {c.name.charAt(0)}
                  </div>
                  {c.online && (
                    <span className="absolute bottom-0 left-0 size-2.5 rounded-full bg-success border-2 border-background" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-sm font-medium truncate">{c.name}</span>
                    <span className="text-[10px] text-muted-foreground shrink-0">{c.time}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground truncate">{c.last}</span>
                    {c.unread > 0 && (
                      <span className="text-[10px] font-medium bg-primary text-primary-foreground rounded-full min-w-4 h-4 px-1.5 grid place-items-center shrink-0">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="h-11 border-b border-border px-4 flex items-center justify-between bg-background shrink-0">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-accent grid place-items-center text-sm font-medium">
                {current!.name.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-medium">{current!.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {current!.online ? (
                    <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-success" /> متصل الآن</span>
                  ) : "آخر ظهور قبل ساعة"}
                </div>
              </div>
            </div>
            <button onClick={() => setActive(null)} className="text-xs text-muted-foreground hover:text-foreground">
              رجوع
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-subtle/30">
            {messages.map((m, i) => {
              const isEmoji = m.kind === "emoji" || (m.text && isOnlyEmoji(m.text));
              const emojiCount = isEmoji ? m.text!.replace(/\s/g, "").length : 0;

              return (
                <div key={i} className="group relative">
                  <div className={"flex gap-2.5 " + (m.me ? "justify-end" : "")}>
                    {!m.me && <div className="size-7 rounded-full bg-accent shrink-0" />}
                    <div className="max-w-[75%] space-y-1">
                      {m.kind === "voice" ? (
                        <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-card border border-border">
                          <button className="size-8 rounded-full grid place-items-center hover:opacity-80 transition-opacity group/btn">
                            <Play className="size-4 text-primary group-active/btn:scale-90 transition-transform" />
                          </button>
                          <div className="flex-1 flex items-center gap-[2px] h-9">
                            <style>{waveformKeyframes}</style>
                            {[10,6,14,8,18,11,16,7,20,12,22,9,15,5].map((h, j) => (
                              <div key={j} className="flex-1 flex items-center justify-center h-full">
                                <div className="w-[3px] rounded-full bg-primary"
                                  style={{
                                    height: `${h * 4}%`,
                                    animation: `waveform-bar 1.6s ease-in-out infinite`,
                                    animationDelay: `${j * 80}ms`,
                                    animationDuration: `${1.2 + (j % 3) * 0.3}s`,
                                  }} />
                              </div>
                            ))}
                          </div>
                          <span className="text-[11px] text-muted-foreground">0:42</span>
                        </div>
                      ) : m.kind === "image" ? (
                        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent border border-border w-48 h-48 grid place-items-center">
                          <ImageIcon className="size-8 text-muted-foreground/50" />
                        </div>
                      ) : isEmoji ? (
                        <div className={getEmojiSize(emojiCount)}>{m.text}</div>
                      ) : (
                        <div className="px-3.5 py-2 rounded-2xl text-sm leading-relaxed bg-card border border-border">{m.text}</div>
                      )}

                      {m.reactions && m.reactions.length > 0 && (
                        <div className={`flex gap-1 ${m.me ? "justify-end" : ""}`}>
                          {m.reactions.map((r, j) => (
                            <div key={j} className="flex items-center gap-1 px-1.5 h-6 rounded-full bg-card border border-border shadow-sm text-xs">
                              <span>{r.emoji}</span>
                              <span className="text-[10px] text-muted-foreground font-medium">{r.count}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-1.5 px-1">
                        <button onClick={() => setReplyTo(m)} className="opacity-0 group-hover:opacity-100 transition-opacity size-5 rounded hover:bg-accent grid place-items-center text-muted-foreground">
                          <Reply className="size-3" />
                        </button>
                        <span className="text-[10px] text-muted-foreground">{m.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 border-t border-border bg-background">
            {replyTo && (
              <div className="mb-2 px-3 py-2 rounded-lg bg-accent/50 border border-border flex items-center gap-2 text-sm">
                <div className="size-1 rounded-full bg-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-primary">{replyTo.name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {replyTo.kind === "image" ? "صورة" : replyTo.kind === "voice" ? "رسالة صوتية" : replyTo.text}
                  </div>
                </div>
                <button onClick={() => setReplyTo(null)} className="size-6 rounded hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                  <X className="size-3.5" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-1">
              <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <Paperclip className="size-3.5" />
              </button>
              <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <ImageIcon className="size-3.5" />
              </button>
              <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <FileText className="size-3.5" />
              </button>
              <div className="flex-1 rounded-lg border border-border bg-card h-8 px-3 focus-within:ring-2 focus-within:ring-ring/30 transition-shadow flex items-center">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={current ? "اكتب رسالة إلى " + current.name + "..." : "اكتب رسالة..."} className="w-full bg-transparent border-none outline-none text-xs" />
              </div>
              <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <Smile className="size-3.5" />
              </button>
              {input.trim() ? (
                <button className="size-8 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 transition-opacity shrink-0">
                  <Send className="size-3.5" />
                </button>
              ) : (
                <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                  <Mic className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
