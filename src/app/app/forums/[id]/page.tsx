"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, MessageCircle, Share2, Bookmark, Flag, ArrowLeft, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { forumPosts, forumComments, getUser, currentUser } from "@/lib/ripple-data";

export default function ForumPostPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const post = forumPosts.find(p => p.id === id);
  const comments = forumComments[id] || [];
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});

  if (!post) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3">
        <MessageCircle className="size-10 text-muted-foreground/40" />
        <span className="text-sm text-muted-foreground">البوست غير موجود</span>
      </div>
    );
  }

  const author = getUser(post.authorId);
  const score = post.upvotes - post.downvotes;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header */}
      <div className="h-12 border-b border-border px-4 flex items-center gap-3 bg-background shrink-0">
        <button onClick={() => router.back()} className="size-7 rounded-lg grid place-items-center text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="size-4" />
        </button>
        <span className="text-sm font-medium">الموضوع</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto w-full">
          {/* ── Post ── */}
          <div className="px-5 py-5 border-b border-border">
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-1 shrink-0 w-9">
                <button className="size-7 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground hover:text-primary transition-colors">
                  <ChevronLeft className="size-4 rotate-90" />
                </button>
                <span className={cn("text-sm tabular-nums font-medium", score > 0 ? "text-primary" : "text-muted-foreground")}>{score}</span>
                <button className="size-7 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground hover:text-destructive transition-colors">
                  <ChevronLeft className="size-4 -rotate-90" />
                </button>
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{post.communityIcon}</span>
                  <span className="text-[10px] font-medium text-muted-foreground">{post.community}</span>
                  <span className="text-[10px] text-muted-foreground/40">·</span>
                  <span className="text-[10px] text-muted-foreground">بواسطة {author?.name || "غير معروف"}</span>
                  <span className="text-[10px] text-muted-foreground/40">·</span>
                  <span className="text-[10px] text-muted-foreground">{post.time}</span>
                </div>
                <h1 className="text-base font-medium leading-snug">{post.title}</h1>
                <p className="text-sm text-muted-foreground leading-relaxed">{post.content}</p>
                <div className="flex gap-1.5 flex-wrap">
                  {post.tags.map(t => (
                    <span key={t} className="px-2 h-5 rounded-full bg-primary/10 text-[10px] font-medium text-primary">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <MessageCircle className="size-3.5" />
                    {post.commentCount}
                  </button>
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <Share2 className="size-3.5" />
                    مشاركة
                  </button>
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <Bookmark className="size-3.5" />
                    حفظ
                  </button>
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <Flag className="size-3.5" />
                    بلّغ
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Comments ── */}
          <div className="px-5 py-4 space-y-4">
            <h2 className="text-xs font-medium text-muted-foreground">
              {comments.length} تعليق
            </h2>

            {comments.length === 0 ? (
              <div className="text-center py-12 text-sm text-muted-foreground">ما في تعليقات. كن أول من يعلق!</div>
            ) : (
              comments.map(comment => (
                <CommentThread key={comment.id} comment={comment} depth={0} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── Add Comment ── */}
      <div className="border-t border-border px-4 py-3 bg-background shrink-0">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="size-7 rounded-full grid place-items-center text-[9px] font-medium text-white shrink-0 bg-primary">
            {currentUser.name.charAt(0)}
          </div>
          <div className="flex-1 flex items-center gap-1 border border-border rounded-lg h-10 px-3 focus-within:ring-2 focus-within:ring-ring/30 transition-shadow">
            <input placeholder="أكتب تعليق..."
              className="flex-1 bg-transparent border-none outline-none text-sm" />
            <button className="size-8 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
              <Send className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommentThread({ comment, depth }: { comment: import("@/lib/ripple-data").ForumComment; depth: number }) {
  const author = getUser(comment.authorId);
  const score = comment.upvotes - comment.downvotes;

  return (
    <div className={cn(depth > 0 && "mr-6 pr-3 border-r-2 border-border/40")}>
      <div className="flex gap-2.5 py-2">
        <div className="size-7 rounded-full grid place-items-center text-[9px] font-medium text-white shrink-0 mt-0.5"
          style={{ background: `linear-gradient(135deg, oklch(0.7 0.09 ${comment.authorId.charCodeAt(1) * 30}), oklch(0.55 0.08 ${comment.authorId.charCodeAt(1) * 30}))` }}>
          {author?.name.charAt(0) || "?"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-medium">{author?.name || "غير معروف"}</span>
            <span className="text-[10px] text-muted-foreground">{comment.time}</span>
          </div>
          <p className="text-sm leading-relaxed mt-1">{comment.text}</p>
          <div className="flex items-center gap-3 mt-1.5">
            <div className="flex items-center gap-1">
              <button className="size-6 rounded hover:bg-accent grid place-items-center text-muted-foreground hover:text-primary">
                <ChevronLeft className="size-3 rotate-90" />
              </button>
              <span className={cn("text-[11px] tabular-nums font-medium", score > 0 ? "text-primary" : "text-muted-foreground")}>{score}</span>
              <button className="size-6 rounded hover:bg-accent grid place-items-center text-muted-foreground hover:text-destructive">
                <ChevronLeft className="size-3 -rotate-90" />
              </button>
            </div>
            <button className="text-[11px] text-muted-foreground hover:text-foreground transition-colors">رد</button>
          </div>

          {/* Replies */}
          {comment.replies.length > 0 && (
            <div className="mt-2">
              {comment.replies.map(reply => (
                <CommentThread key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
