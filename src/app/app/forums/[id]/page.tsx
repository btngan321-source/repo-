"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ThumbsUp, ThumbsDown, MessageCircle, Share2, Bookmark, Flag, ArrowLeft, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { forumPosts, forumComments, getUser, currentUser, type ForumComment } from "@/lib/ripple-data";

type VoteState = "up" | "down" | null;

export default function ForumPostPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const post = forumPosts.find(p => p.id === id);
  const initialComments = forumComments[id] || [];
  const [comments, setComments] = useState<ForumComment[]>(initialComments);
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [activeReply, setActiveReply] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState("");
  const [postVote, setPostVote] = useState<VoteState>(null);
  const [commentVotes, setCommentVotes] = useState<Record<string, VoteState>>({});

  if (!post) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3">
        <MessageCircle className="size-10 text-muted-foreground/40" />
        <span className="text-sm text-muted-foreground">البوست غير موجود</span>
      </div>
    );
  }

  const author = getUser(post.authorId);
  const postScore = (post.upvotes - post.downvotes) + (postVote === "up" ? 1 : 0) + (postVote === "down" ? -1 : 0);

  const submitComment = () => {
    if (!commentInput.trim()) return;
    const newComment: ForumComment = {
      id: "nc" + Date.now(),
      postId: post.id,
      authorId: "me",
      text: commentInput.trim(),
      time: "الآن",
      upvotes: 0,
      downvotes: 0,
      replies: [],
    };
    setComments([...comments, newComment]);
    setCommentInput("");
  };

  const submitReply = (parentId: string) => {
    const text = replyInputs[parentId];
    if (!text?.trim()) return;
    const newReply: ForumComment = {
      id: "nr" + Date.now(),
      postId: post.id,
      authorId: "me",
      text: text.trim(),
      time: "الآن",
      upvotes: 0,
      downvotes: 0,
      replies: [],
    };
    const addReply = (list: ForumComment[]): ForumComment[] =>
      list.map(c => c.id === parentId ? { ...c, replies: [...c.replies, newReply] } : { ...c, replies: addReply(c.replies) });
    setComments(addReply(comments));
    setReplyInputs({ ...replyInputs, [parentId]: "" });
    setActiveReply(null);
  };

  const voteComment = (cid: string, dir: "up" | "down") => {
    setCommentVotes(prev => ({ ...prev, [cid]: prev[cid] === dir ? null : dir }));
  };

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="h-12 border-b border-border px-4 flex items-center gap-3 bg-background shrink-0">
        <button onClick={() => router.back()} className="size-7 rounded-lg grid place-items-center text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="size-4" />
        </button>
        <span className="text-sm font-medium">الموضوع</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto w-full">
          <div className="px-5 py-5 border-b border-border">
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-1 shrink-0 w-9">
                <button onClick={() => setPostVote(v => v === "up" ? null : "up")}
                  className={cn("size-7 rounded-lg grid place-items-center transition-colors", postVote === "up" ? "text-primary bg-primary/10" : "text-muted-foreground hover:bg-accent hover:text-primary")}>
                  <ThumbsUp className="size-3.5" />
                </button>
                <span className={cn("text-sm tabular-nums font-medium", postScore > 0 ? "text-primary" : postScore < 0 ? "text-destructive" : "text-muted-foreground")}>{postScore}</span>
                <button onClick={() => setPostVote(v => v === "down" ? null : "down")}
                  className={cn("size-7 rounded-lg grid place-items-center transition-colors", postVote === "down" ? "text-destructive bg-destructive/10" : "text-muted-foreground hover:bg-accent hover:text-destructive")}>
                  <ThumbsDown className="size-3.5" />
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

                {post.images && post.images.length > 0 && (
                  <div className={cn("grid gap-1.5", post.images.length === 1 ? "grid-cols-1 max-w-sm" : "grid-cols-2")}>
                    {post.images.slice(0, 4).map((img, i) => (
                      <div key={i} className="relative overflow-hidden rounded-lg bg-accent/30 aspect-video">
                        <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                {post.files && post.files.length > 0 && (
                  <div className="space-y-1.5">
                    {post.files.map((f, i) => (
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

                <div className="flex gap-1.5 flex-wrap">
                  {post.tags.map(t => (
                    <span key={t} className="px-2 h-5 rounded-full bg-primary/10 text-[10px] font-medium text-primary">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <MessageCircle className="size-3.5" />
                    {comments.length}
                  </button>
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <Share2 className="size-3.5" /> مشاركة
                  </button>
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <Bookmark className="size-3.5" /> حفظ
                  </button>
                  <button className="h-7 px-2.5 rounded-lg hover:bg-accent flex items-center gap-1.5 text-xs text-muted-foreground transition-colors">
                    <Flag className="size-3.5" /> بلّغ
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 py-4 space-y-4">
            <h2 className="text-xs font-medium text-muted-foreground">{comments.length} تعليق</h2>
            {comments.length === 0 ? (
              <div className="text-center py-12 text-sm text-muted-foreground">ما في تعليقات. كن أول من يعلق!</div>
            ) : (
              comments.map(comment => (
                <CommentThread key={comment.id} comment={comment} depth={0}
                  votes={commentVotes} onVote={voteComment}
                  replyInputs={replyInputs} setReplyInputs={setReplyInputs}
                  activeReply={activeReply} setActiveReply={setActiveReply}
                  onSubmitReply={submitReply} />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-3 bg-background shrink-0">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="size-7 rounded-full grid place-items-center text-[9px] font-medium text-white shrink-0 bg-primary">
            {currentUser.name.charAt(0)}
          </div>
          <div className="flex-1 flex items-center gap-1 border border-border rounded-lg h-10 px-3 focus-within:ring-2 focus-within:ring-ring/30 transition-shadow">
            <input value={commentInput} onChange={e => setCommentInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") submitComment(); }}
              placeholder="أكتب تعليق..."
              className="flex-1 bg-transparent border-none outline-none text-sm" />
            <button onClick={submitComment} className="size-8 rounded-lg hover:bg-accent grid place-items-center text-primary shrink-0">
              <Send className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommentThread({ comment, depth, votes, onVote, replyInputs, setReplyInputs, activeReply, setActiveReply, onSubmitReply }: {
  comment: ForumComment;
  depth: number;
  votes: Record<string, VoteState>;
  onVote: (cid: string, dir: "up" | "down") => void;
  replyInputs: Record<string, string>;
  setReplyInputs: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  activeReply: string | null;
  setActiveReply: React.Dispatch<React.SetStateAction<string | null>>;
  onSubmitReply: (parentId: string) => void;
}) {
  const author = getUser(comment.authorId);
  const v = votes[comment.id];
  const score = (comment.upvotes - comment.downvotes) + (v === "up" ? 1 : 0) + (v === "down" ? -1 : 0);
  const isReplying = activeReply === comment.id;

  return (
    <div className={cn(depth > 0 && "mr-6 pr-3 border-r-2 border-border/40")}>
      <div className="flex gap-2.5 py-2">
        <div className="size-7 rounded-full grid place-items-center text-[9px] font-medium text-white shrink-0 mt-0.5 bg-primary">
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
              <button onClick={() => onVote(comment.id, "up")}
                className={cn("size-6 rounded grid place-items-center transition-colors", v === "up" ? "text-primary" : "text-muted-foreground hover:text-primary hover:bg-accent")}>
                <ThumbsUp className="size-3" />
              </button>
              <span className={cn("text-[11px] tabular-nums font-medium min-w-[1.5ch] text-center", score > 0 ? "text-primary" : score < 0 ? "text-destructive" : "")}>{score}</span>
              <button onClick={() => onVote(comment.id, "down")}
                className={cn("size-6 rounded grid place-items-center transition-colors", v === "down" ? "text-destructive" : "text-muted-foreground hover:text-destructive hover:bg-accent")}>
                <ThumbsDown className="size-3" />
              </button>
            </div>
            <button onClick={() => setActiveReply(isReplying ? null : comment.id)}
              className={cn("text-[11px] transition-colors", isReplying ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
              رد
            </button>
          </div>

          {isReplying && (
            <div className="mt-2 flex items-center gap-2">
              <input
                value={replyInputs[comment.id] || ""}
                onChange={e => setReplyInputs(prev => ({ ...prev, [comment.id]: e.target.value }))}
                onKeyDown={e => { if (e.key === "Enter") onSubmitReply(comment.id); }}
                placeholder={`رد على ${author?.name || ""}...`}
                autoFocus
                className="flex-1 h-8 px-3 text-xs bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-ring/30"
              />
              <button onClick={() => onSubmitReply(comment.id)}
                className="size-8 rounded-lg bg-primary grid place-items-center text-primary-foreground shrink-0 hover:opacity-90">
                <Send className="size-3.5" />
              </button>
            </div>
          )}

          {comment.replies.length > 0 && (
            <div className="mt-2">
              {comment.replies.map(reply => (
                <CommentThread key={reply.id} comment={reply} depth={depth + 1}
                  votes={votes} onVote={onVote}
                  replyInputs={replyInputs} setReplyInputs={setReplyInputs}
                  activeReply={activeReply} setActiveReply={setActiveReply}
                  onSubmitReply={onSubmitReply} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
