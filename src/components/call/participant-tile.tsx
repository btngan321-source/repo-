import { useRef, useState } from "react";
import { Mic, MicOff, Crown, Shield, Headphones, EyeOff, UserX, MoreHorizontal, Maximize2 } from "lucide-react";
import type { Participant } from "@/lib/call-data";
import { roleLabel } from "@/lib/call-data";

type Props = {
  p: Participant;
  isDragging: boolean;
  onHide: (id: string) => void;
  onKick: (id: string) => void;
  onFocus: (id: string) => void;
  onResize: (id: string, dCol: number, dRow: number) => void;
  onDragStart: (id: string) => void;
  onDragOver: (id: string, side: "before" | "after") => void;
  onDragEnd: () => void;
  onDrop: () => void;
};

const roleIcon: Record<Participant["role"], typeof Crown> = {
  admin: Crown, moderator: Shield, speaker: Mic, listener: Headphones,
};

export function ParticipantTile({ p, isDragging, onHide, onKick, onFocus, onResize, onDragStart, onDragOver, onDragEnd, onDrop }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const RoleIcon = roleIcon[p.role];
  const tileRef = useRef<HTMLDivElement>(null);

    const beginResize = (e: React.MouseEvent, corner: "e" | "s" | "se") => {
    e.stopPropagation(); e.preventDefault();
    const startX = e.clientX; const startY = e.clientY;
    const cellW = tileRef.current ? tileRef.current.offsetWidth / p.colSpan : 80;
    const cellH = tileRef.current ? tileRef.current.offsetHeight / p.rowSpan : 90;
    let lastDC = 0, lastDR = 0;
    let armed = false;
    const move = (ev: MouseEvent) => {
      const dx = corner === "s" ? 0 : (startX - ev.clientX);
      const dy = corner === "e" ? 0 : (ev.clientY - startY);
      const t = armed ? 1 : 1.5;
      const step = (v: number, cell: number) => {
        const s = v / cell;
        if (s >= t) { armed = true; return Math.floor(s); }
        if (s <= -t) { armed = true; return Math.ceil(s); }
        return 0;
      };
      const dc = step(dx, cellW); const dr = step(dy, cellH);
      if (dc !== lastDC || dr !== lastDR) { onResize(p.id, dc - lastDC, dr - lastDR); lastDC = dc; lastDR = dr; }
    };
    const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const side = x > rect.width / 2 ? "before" : "after";
    onDragOver(p.id, side);
  };

  return (
    <div ref={tileRef}
      draggable
      onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; onDragStart(p.id); }}
      onDragOver={handleDragOver}
      onDragEnd={onDragEnd}
      onDrop={(e) => { e.preventDefault(); onDrop(); }}
      onDoubleClick={() => onFocus(p.id)}
      style={{ gridColumn: `span ${p.colSpan}`, gridRow: `span ${p.rowSpan}` }}
      className={[
        "group relative overflow-hidden rounded-2xl bg-card select-none cursor-grab active:cursor-grabbing",
        "border transition-all duration-200",
        isDragging ? "opacity-40 scale-[0.98]" : "",
        p.speaking ? "border-speaking" : "border-border",
      ].join(" ")}
    >
      {p.cameraOn ? (
        <div className="absolute inset-0 bg-card">
          {p.screenSharing && (
            <div className="absolute inset-3 rounded-lg border border-border bg-card flex items-center justify-center">
              <div className="text-[11px] text-muted-foreground tracking-wider">مشاركة الشاشة</div>
            </div>
          )}
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-card">
          <div
            className="grid place-items-center rounded-full text-white font-medium bg-primary"
            style={{
              width: `min(35%, 88px)`, aspectRatio: "1",
              fontSize: "clamp(13px, 3vw, 24px)",
            }}>
            {p.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
          </div>
        </div>
      )}

      <div className="absolute top-2 right-2 flex gap-1.5 items-center">
        {p.screenSharing && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-card text-foreground border border-border">يشارك الشاشة</span>
        )}
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-card text-foreground border border-border flex items-center gap-1">
          <RoleIcon className="w-3 h-3" />
          {roleLabel[p.role]}
        </span>
      </div>

      <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
        <button onClick={(e) => { e.stopPropagation(); onFocus(p.id); }}
          className="h-7 w-7 grid place-items-center rounded-lg bg-card border border-border hover:bg-border" title="تركيز">
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
        <button onClick={(e) => { e.stopPropagation(); setMenuOpen(v => !v); }}
          className="h-7 w-7 grid place-items-center rounded-lg bg-card border border-border hover:bg-border" title="خيارات">
          <MoreHorizontal className="w-3.5 h-3.5" />
        </button>
        {menuOpen && (
          <div className="absolute top-9 left-0 w-40 rounded-xl bg-popover border border-border shadow-lg py-1 text-sm z-30"
            onClick={(e) => e.stopPropagation()}>
            <button onClick={() => { onHide(p.id); setMenuOpen(false); }}
              className="w-full text-right px-3 py-1.5 hover:bg-accent flex items-center gap-2">
              <EyeOff className="w-3.5 h-3.5" /> إخفاء البلاطة
            </button>
            <button onClick={() => { onKick(p.id); setMenuOpen(false); }}
              className="w-full text-right px-3 py-1.5 hover:bg-accent text-destructive flex items-center gap-2">
              <UserX className="w-3.5 h-3.5" /> طرد
            </button>
          </div>
        )}
      </div>

      <div className="absolute bottom-2 right-2 left-2 flex items-center justify-between gap-2">
        <div className="bg-card border border-border rounded-lg px-2.5 py-1 text-xs text-foreground max-w-[70%] truncate">
          {p.name}
        </div>
        <div className={`h-7 w-7 grid place-items-center rounded-lg bg-card border border-border ${!p.micOn && "text-destructive"}`}>
          {p.micOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
        </div>
      </div>

      <div onMouseDown={(e) => beginResize(e, "e")}
        className="absolute top-2 bottom-2 left-0 w-1.5 cursor-ew-resize hover:bg-border-strong/60 rounded-r" />
      <div onMouseDown={(e) => beginResize(e, "s")}
        className="absolute right-2 left-2 bottom-0 h-1.5 cursor-ns-resize hover:bg-border-strong/60 rounded-b" />
      <div onMouseDown={(e) => beginResize(e, "se")}
        className="absolute bottom-0 left-0 w-3 h-3 cursor-nesw-resize">
        <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-border-strong rounded-bl" />
      </div>
    </div>
  );
}
