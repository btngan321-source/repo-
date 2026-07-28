import { ArrowBigDown, ArrowBigUp, MessageSquare, Share2 } from "lucide-react";
import { Avatar } from "./Avatar";
import { Tag } from "./Tag";
import type { RplPost } from "@/lib/ripple-data";

const tagColors = ["primary", "success", "purple", "teal", "warning"] as const;

export function PostCard({ post, compact }: { post: RplPost; compact?: boolean }) {
  return (
    <article className="group flex gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="order-last flex w-11 flex-col items-center gap-1.5 rounded-xl bg-card py-2.5">
        <button className="text-muted-foreground/60 hover:text-success transition">
          <ArrowBigUp className="h-5 w-5" />
        </button>
        <span className="text-sm font-bold tabular-nums">{post.votes}</span>
        <button className="text-muted-foreground/60 hover:text-destructive transition">
          <ArrowBigDown className="h-5 w-5" />
        </button>
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-2.5 flex items-center gap-2.5 text-sm text-muted-foreground/80">
          <span className="font-semibold text-foreground/90 hover:text-primary cursor-pointer transition">
            k/{post.communityName}
          </span>
          <span className="text-muted-foreground/40">·</span>
          <div className="flex items-center gap-2">
            <Avatar name={post.author} size={20} />
            <span>{post.author}</span>
          </div>
          <span className="text-muted-foreground/40">·</span>
          <span>{post.time}</span>
        </div>

        <h2 className="text-lg font-semibold leading-snug hover:text-primary cursor-pointer transition">
          {post.title}
        </h2>

        {!compact && post.preview && (
          <p className="mt-2.5 line-clamp-2 text-sm text-muted-foreground/80 leading-relaxed">{post.preview}</p>
        )}

        {post.image === "gradient" && !compact && (
          <div className="mt-4 h-48 w-full rounded-xl bg-card border border-border" />
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {post.tags.map((t, i) => (
            <Tag key={t} color={tagColors[i % tagColors.length]}>#{t}</Tag>
          ))}
          <div className="ms-auto flex items-center gap-4 text-sm text-muted-foreground/70">
            <button className="flex items-center gap-1.5 hover:text-foreground transition">
              <MessageSquare className="h-4 w-4" /> {post.comments}
            </button>
            <button className="flex items-center gap-1.5 hover:text-foreground transition">
              <Share2 className="h-4 w-4" /> مشاركة
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
