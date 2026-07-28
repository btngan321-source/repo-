"use client";

import { useState, useMemo } from "react";
import { MessageCircle, Plus, ChevronDown, Hash, ThumbsUp, ThumbsDown, Paperclip, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { forumPosts, forumComments, getUser, type ForumPost } from "@/lib/ripple-data";

const allTags = [...new Set(forumPosts.flatMap(p => p.tags))];
const communities = [...new Set(forumPosts.map(p => p.community))];

const timeOptions = ["الكل", "اليوم", "هذا الأسبوع", "هذا الشهر"];
const topicOptions = ["الكل", ...allTags];
const sortOptions = ["الأحدث", "الأكثر تفاعلاً"];

type VoteState = "up" | "down" | null;

export default function Forums() {
  const [nav, setNav] = useState("all");
  const [time, setTime] = useState("الكل");
  const [topic, setTopic] = useState("الكل");
  const [sort, setSort] = useState("الأحدث");
  const [votes, setVotes] = useState<Record<string, VoteState>>({});

  const basePosts = useMemo(() => {
    let list: ForumPost[] = [...forumPosts];
    if (nav === "hot") list = list.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
    else if (nav === "news") list = list.filter(p => p.tags.includes("أخبار"));
    else if (nav === "explore") list = list.sort((a, b) => b.commentCount - a.commentCount);

    if (topic !== "الكل") list = list.filter(p => p.tags.includes(topic));

    if (time !== "الكل") {
      const order = ["اليوم", "هذا الأسبوع", "هذا الشهر", "منذ يوم", "منذ يومين", "منذ 3 أيام", "منذ 4 أيام", "منذ 5 أيام", "منذ أسبوع", "منذ أسبوعين"];
      const idx = timeOptions.indexOf(time);
      list = list.filter(p => {
        const t = order.indexOf(p.time);
        if (idx === 1) return t >= 0 && t <= 1;
        if (idx === 2) return t >= 0 && t <= 5;
        if (idx === 3) return t >= 0 && t <= 9;
        return true;
      });
    }

    if (sort === "الأكثر تفاعلاً") list = [...list].sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
    else list = [...list].reverse();

    return list;
  }, [nav, topic, time, sort]);

  const vote = (id: string, dir: "up" | "down") => {
    setVotes(prev => ({ ...prev, [id]: prev[id] === dir ? null : dir }));
  };

  const getScore = (p: ForumPost) => {
    const v = votes[p.id];
    const base = p.upvotes - p.downvotes;
    if (v === "up") return base + 1;
    if (v === "down") return base - 1;
    return base;
  };

  return (
    <div className="flex-1 min-h-0 flex">
      <aside className="w-64 shrink-0 border-l border-border bg-background sticky top-0 self-start h-[calc(100vh-3rem)] overflow-y-auto">
        <div className="p-3 border-b border-border">
          <h2 className="text-sm font-semibold">المنتديات</h2>
        </div>
        <div className="p-3 space-y-0.5">
          {[{ id: "all", label: "الكل" }, { id: "hot", label: "الأشهر" }, { id: "news", label: "الأخبار" }, { id: "explore", label: "المستكشف" }].map(item => (
            <button key={item.id} onClick={() => setNav(item.id)}
              className={cn("w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                nav === item.id ? "bg-accent text-foreground font-medium" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}>
              <span className={cn("size-2 rounded-full shrink-0", nav === item.id ? "bg-primary" : "bg-muted")} />
              {item.label}
            </button>
          ))}
        </div>
        <div className="px-3 pb-1"><div className="border-t border-border" /></div>
        <div className="px-3 mb-1">
          <h3 className="text-xs font-medium text-muted-foreground px-3 py-1.5">التصنيفات</h3>
          <div className="space-y-0.5">
            {allTags.slice(0, 10).map(t => (
              <button key={t} onClick={() => setTopic(t)}
                className={cn("w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm transition-colors",
                  topic === t ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}>
                <Hash className="size-3.5 shrink-0" />
                <span className="truncate">{t}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="px-3 pb-1"><div className="border-t border-border" /></div>
        <Link href="/app/forums/create"
          className="mx-3 mb-2 flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
          <Plus className="size-3.5" />
          أنشئ منتدى
        </Link>
        <div className="px-3 pb-1"><div className="border-t border-border" /></div>
        <div className="px-3 pb-3">
          <h3 className="text-xs font-medium text-muted-foreground px-3 py-1.5">المجتمعات</h3>
          <div className="space-y-0.5">
            {communities.map(c => (
              <Link key={c} href="/app/communities"
                className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                <span className="text-base shrink-0">{forumPosts.find(p => p.community === c)?.communityIcon}</span>
                <span className="truncate">{c}</span>
              </Link>
            ))}
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="shrink-0 px-4 py-3 border-b border-border flex items-center gap-2">
          {[
            { value: time, set: setTime, options: timeOptions },
            { value: topic, set: setTopic, options: topicOptions },
            { value: sort, set: setSort, options: sortOptions },
          ].map((f, i) => (
            <div key={i} className="relative">
              <select value={f.value} onChange={e => f.set(e.target.value)}
                className="appearance-none h-9 px-3 pr-8 text-xs bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-ring/30 cursor-pointer">
                {f.options.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown className="size-3 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
            </div>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {basePosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <MessageCircle className="size-10 text-muted-foreground/40" />
              <span className="text-sm text-muted-foreground">ما لقينا شي</span>
            </div>
          ) : (
            <div className="space-y-2">
              {basePosts.map(p => {
                const author = getUser(p.authorId);
                const score = getScore(p);
                const v = votes[p.id];
                const images = p.images || [];
                const files = p.files || [];
                return (
                  <Link key={p.id} href={`/app/forums/${p.id}`}
                    className="block bg-card border border-border rounded-xl hover:border-primary/30 transition-all overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2.5">
                        <span className="text-base leading-none">{p.communityIcon}</span>
                        <span className="font-medium text-foreground/70">{p.community}</span>
                        <span className="text-muted-foreground/40">·</span>
                        <span>{author?.name || "غير معروف"}</span>
                        <span className="text-muted-foreground/40">·</span>
                        <span>{p.time}</span>
                      </div>
                      <h2 className="text-sm font-semibold leading-snug mb-1.5">{p.title}</h2>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{p.content}</p>
                    </div>

                    {images.length > 0 && (
                      <div className={cn(
                        "px-4 pb-4",
                        images.length === 1 && "max-w-sm",
                        images.length >= 2 && "grid gap-1.5",
                        images.length === 2 && "grid-cols-2",
                        images.length === 3 && "grid-cols-3",
                        images.length >= 4 && "grid-cols-2",
                      )}>
                        {images.slice(0, 4).map((img, i) => (
                          <div key={i} className={cn(
                            "relative overflow-hidden rounded-lg bg-accent/30",
                            images.length === 1 && "aspect-video",
                            images.length >= 2 && "aspect-square",
                          )}>
                            <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                            {i === 3 && images.length > 4 && (
                              <div className="absolute inset-0 bg-black/40 grid place-items-center">
                                <span className="text-white text-xs font-semibold">+{images.length - 4}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {files.length > 0 && (
                      <div className="px-4 pb-4 space-y-1.5">
                        {files.map((f, i) => (
                          <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-accent/40 border border-border/50">
                            <span className="text-base">{f.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-medium truncate">{f.name}</div>
                              <div className="text-[10px] text-muted-foreground">{f.size}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {forumComments[p.id]?.length > 0 && (
                      <div className="px-4 pb-2">
                        <div className="mr-12 pr-3 border-r-2 border-border/40 py-2.5 space-y-2">
                          {forumComments[p.id].slice(0, 2).map(c => {
                            const ca = getUser(c.authorId);
                            return (
                              <div key={c.id} className="text-xs">
                                <span className="font-medium text-foreground/70">{ca?.name || "غير معروف"}</span>
                                <span className="text-muted-foreground mr-1.5">{c.text}</span>
                              </div>
                            );
                          })}
                          {forumComments[p.id].length > 2 && (
                            <span className="text-[11px] text-muted-foreground/60">عرض الردود ({forumComments[p.id].length - 1})</span>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="px-4 pb-3 pt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <button onClick={e => { e.preventDefault(); e.stopPropagation(); vote(p.id, "up"); }}
                          className={cn("p-1 -m-1 rounded hover:bg-accent transition-colors", v === "up" ? "text-primary" : "hover:text-primary")}>
                          <ThumbsUp className="size-3.5" />
                        </button>
                        <span className={cn("font-medium tabular-nums min-w-[1.5ch] text-center", score > 0 ? "text-primary" : score < 0 ? "text-destructive" : "")}>{score}</span>
                        <button onClick={e => { e.preventDefault(); e.stopPropagation(); vote(p.id, "down"); }}
                          className={cn("p-1 -m-1 rounded hover:bg-accent transition-colors", v === "down" ? "text-destructive" : "hover:text-destructive")}>
                          <ThumbsDown className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-muted-foreground/20">|</span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="size-3.5" />
                        <span>{p.commentCount}</span>
                      </span>
                      {images.length > 0 && (
                        <>
                          <span className="text-muted-foreground/20">|</span>
                          <span className="flex items-center gap-1">
                            <ImageIcon className="size-3" />
                            <span>{images.length}</span>
                          </span>
                        </>
                      )}
                      {files.length > 0 && (
                        <>
                          <span className="text-muted-foreground/20">|</span>
                          <span className="flex items-center gap-1">
                            <Paperclip className="size-3" />
                            <span>{files.length}</span>
                          </span>
                        </>
                      )}
                      <div className="mr-auto flex gap-1.5">
                        {p.tags.slice(0, 3).map(t => (
                          <span key={t} className="px-2 h-4 rounded-full bg-primary/10 text-[10px] font-medium text-primary">{t}</span>
                        ))}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
