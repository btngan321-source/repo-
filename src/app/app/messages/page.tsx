"use client";

import { useState } from "react";
import { Search, Send, Paperclip, Smile, Plus, Phone, Video, Mic, ArrowLeft } from "lucide-react";

const chats = [
  { id: 1, name: "ليلى سليم", last: "شكراً لك 🌸", time: "12:45", unread: 2, online: true },
  { id: 2, name: "فريق التصميم", last: "أحمد: تم رفع الملف", time: "11:20", unread: 0, group: true },
  { id: 3, name: "يوسف علي", last: "متى الاجتماع القادم؟", time: "10:05", unread: 1, online: true },
  { id: 4, name: "مطوّرو الويب", last: "سارة: تم تحديث الكود", time: "أمس", unread: 0, group: true },
  { id: 5, name: "منى حسن", last: "بالتوفيق!", time: "أمس", unread: 0 },
  { id: 6, name: "خالد المنصور", last: "أرسلت لك الملف", time: "الاثنين", unread: 0 },
];

const msgData = [
  { me: false, name: "ليلى سليم", text: "مرحباً أحمد! كيف تسير المشاريع؟", time: "12:40" },
  { me: true, name: "", text: "❤️", time: "12:41" },
  { me: false, name: "ليلى سليم", text: "رائع. هل يمكنك مشاركة التصاميم؟", time: "12:42" },
  { me: true, name: "", text: "", time: "12:43", kind: "image" },
  { me: false, name: "ليلى سليم", text: "", time: "12:44", kind: "voice" },
  { me: false, name: "ليلى سليم", text: "شكراً لك 🌸", time: "12:45" },
];

export default function Messages() {
  const [active, setActive] = useState(1);
  const [input, setInput] = useState("");
  const current = chats.find((c) => c.id === active)!;

  return (
    <div className="flex flex-1 min-h-0">
      <aside className="w-72 shrink-0 border-l border-border flex flex-col min-h-0">
        <div className="shrink-0 p-3 border-b border-border">
          <h2 className="text-sm font-semibold mb-2">المحادثات</h2>
          <div className="relative">
            <Search className="size-3.5 absolute top-1/2 -translate-y-1/2 right-2.5 text-muted-foreground" />
            <input placeholder="بحث..." className="w-full h-8 pr-8 pl-3 text-xs bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-ring/30" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map((c) => (
            <button key={c.id} onClick={() => setActive(c.id)}
              className={"w-full flex items-center gap-3 px-3 h-14 text-right transition-colors " + (active === c.id ? "bg-accent" : "hover:bg-accent/50")}>
              <div className="relative shrink-0">
                <div className="size-9 rounded-full bg-accent grid place-items-center text-sm font-medium">{c.name.charAt(0)}</div>
                {c.online && <span className="absolute bottom-0 left-0 size-2.5 rounded-full bg-success border-2 border-background" />}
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
          ))}
        </div>
      </aside>

      <section className="flex-1 min-w-0 flex flex-col">
        <div className="shrink-0 h-12 px-4 border-b border-border flex items-center justify-between bg-background">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-accent grid place-items-center text-sm font-medium">{current.name.charAt(0)}</div>
            <div>
              <div className="text-sm font-medium">{current.name}</div>
              <div className="text-[10px] text-muted-foreground">
                {current.online ? "متصل" : "منذ ساعة"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {[Phone, Video].map((I, i) => (<button key={i} className="size-7 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground"><I className="size-3.5" /></button>))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {msgData.map((m, i) => {
            const isEmoji = m.text && /^[\p{Emoji}\p{Emoji_Presentation}\s]*$/u.test(m.text);
            return (
              <div key={i} className={"flex gap-2 " + (m.me ? "justify-end" : "")}>
                {!m.me && <div className="size-6 rounded-full bg-accent shrink-0 mt-1" />}
                <div className="max-w-[70%] space-y-1">
                  {m.kind === "voice" ? (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-card border border-border">
                      <button className="size-7 rounded-full grid place-items-center hover:opacity-80">
                        <svg viewBox="0 0 24 24" className="size-3.5 fill-primary"><polygon points="5,3 19,12 5,21" /></svg>
                      </button>
                      <div className="flex items-center gap-[2px] h-8">
                        {[10,6,14,8,18,11,16,7,20,12,22,9,15,5,17,10,13,6,19,8].map((h, j) => (
                          <div key={j} className="w-[2px] rounded-full bg-primary/60"
                            style={{ height: `${h * 4}%` }} />
                        ))}
                      </div>
                      <span className="text-[10px] text-muted-foreground">0:42</span>
                    </div>
                  ) : m.kind === "image" ? (
                    <div className="rounded-xl overflow-hidden border border-border">
                      <img src="/placeholder.svg" alt="" className="max-w-48 max-h-60 object-contain" />
                    </div>
                  ) : isEmoji ? (
                    <div className="text-3xl px-1">{m.text}</div>
                  ) : (
                    <div className="px-3 py-2 rounded-2xl text-sm bg-card border border-border">{m.text}</div>
                  )}
                  <div className="text-[10px] text-muted-foreground px-1">{m.time}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="shrink-0 border-t border-border bg-background">
          <div className="flex items-center gap-1.5 p-3">
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
              <Paperclip className="size-3.5" />
            </button>
            <div className="flex-1 rounded-lg border border-border bg-card h-9 px-3 focus-within:ring-2 focus-within:ring-ring/30 transition-shadow flex items-center">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={"اكتب رسالة..."} className="w-full bg-transparent border-none outline-none text-sm" />
            </div>
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
              <Smile className="size-3.5" />
            </button>
            {input.trim() ? (
              <button className="size-8 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 shrink-0">
                <Send className="size-3.5" />
              </button>
            ) : (
              <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                <Mic className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
