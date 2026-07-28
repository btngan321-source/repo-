"use client";

import { useEffect, useMemo, useState } from "react";
import { Signal, Eye, PhoneIncoming, PhoneOutgoing, Video, Phone } from "lucide-react";
import { users } from "@/lib/ripple-data";
import { initialParticipants, type Participant } from "@/lib/call-data";
import { ParticipantTile } from "@/components/call/participant-tile";
import { IncomingCallScreen, OutgoingCallScreen } from "@/components/call/call-screens";
import { ControlsBar } from "@/components/call/controls-bar";

type CallLog = {
  id: string; userId: string; type: "incoming" | "outgoing" | "missed";
  kind: "audio" | "video"; time: string; duration?: string;
};

const callLogs: CallLog[] = [
  { id: "cl1", userId: "u1", type: "incoming", kind: "audio", time: "منذ 10 د", duration: "12:34" },
  { id: "cl2", userId: "u2", type: "outgoing", kind: "video", time: "منذ ساعة", duration: "5:20" },
  { id: "cl3", userId: "u3", type: "missed", kind: "audio", time: "منذ 3 ساعات" },
  { id: "cl4", userId: "u4", type: "incoming", kind: "video", time: "أمس", duration: "8:15" },
  { id: "cl5", userId: "u5", type: "missed", kind: "audio", time: "أمس" },
  { id: "cl6", userId: "u1", type: "outgoing", kind: "audio", time: "الثلاثاء", duration: "3:45" },
  { id: "cl7", userId: "u2", type: "incoming", kind: "audio", time: "الاثنين", duration: "1:02" },
  { id: "cl8", userId: "u3", type: "missed", kind: "video", time: "الأحد" },
];

type PageState = "idle" | "active" | "incoming" | "outgoing";

const meParticipant: Participant = {
  id: "me", name: "أحمد", role: "admin",
  cameraOn: true, micOn: true, speaking: false, screenSharing: false,
  hidden: false, avatarHue: 40, colSpan: 4, rowSpan: 2,
};

function computeSpans(ps: Participant[]): Participant[] {
  const n = ps.length;
  if (n === 0) return ps;

  const presets: Record<number, { col: number; row: number }[]> = {
    1: [{ col: 12, row: 6 }],
    2: [{ col: 8, row: 4 }, { col: 4, row: 4 }],
    3: [{ col: 8, row: 3 }, { col: 4, row: 3 }, { col: 4, row: 3 }],
    4: [{ col: 6, row: 3 }, { col: 6, row: 3 }, { col: 4, row: 3 }, { col: 4, row: 3 }],
    5: [{ col: 6, row: 3 }, { col: 6, row: 3 }, { col: 4, row: 3 }, { col: 4, row: 3 }, { col: 4, row: 3 }],
    6: [{ col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }],
    7: [{ col: 8, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }],
    8: [{ col: 8, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 2 }],
  };
  const preset = presets[Math.min(n, 8)] ?? presets[8]!;

  const scored = ps.map(p => ({
    id: p.id,
    score: (p.screenSharing ? 100 : 0) + (p.speaking ? 10 : 0) + (p.cameraOn ? 1 : 0),
  }));
  const sortedIds = [...scored].sort((a, b) => b.score - a.score).map(s => s.id);

  const spanMap: Record<string, { col: number; row: number }> = {};
  sortedIds.forEach((id, i) => {
    const s = preset[i] ?? preset[preset.length - 1];
    spanMap[id] = { col: s.col, row: s.row };
  });

  return ps.map(p => ({ ...p, colSpan: spanMap[p.id].col, rowSpan: spanMap[p.id].row }));
}

function autoFillRow(ps: Participant[]): Participant[] {
  const result = ps.map(p => ({ ...p }));
  let rowStart = 0, rowCols = 0;
  const rows: Participant[][] = [];
  for (let i = 0; i < result.length; i++) {
    if (rowCols + result[i].colSpan > 12 && i > rowStart) {
      rows.push(result.slice(rowStart, i));
      rowStart = i; rowCols = 0;
    }
    rowCols += result[i].colSpan;
  }
  if (rowStart < result.length) rows.push(result.slice(rowStart));
  const output: Participant[] = [];
  for (const row of rows) {
    const total = row.reduce((s, p) => s + p.colSpan, 0);
    if (total < 12) {
      const gap = 12 - total;
      let rem = gap;
      const sorted = [...row].sort((a, b) => b.colSpan - a.colSpan);
      for (let i = 0; i < sorted.length; i++) {
        const share = Math.floor(gap * sorted[i].colSpan / total);
        sorted[i].colSpan += share; rem -= share;
      }
      if (rem > 0) sorted[0].colSpan += rem;
    }
    output.push(...row);
  }
  return output;
}

const oneOnOne = computeSpans([
  meParticipant,
  { id: "u1", name: "ليلى سليم", role: "speaker", cameraOn: true, micOn: true, speaking: false, screenSharing: false, hidden: false, avatarHue: 210, colSpan: 4, rowSpan: 2 },
]);

const groupCall = computeSpans([
  meParticipant,
  ...initialParticipants,
]);

export default function Calls() {
  const [pageState, setPageState] = useState<PageState>("idle");
  const [participants, setParticipants] = useState<Participant[]>(oneOnOne);
  const [order, setOrder] = useState<string[]>(participants.map(p => p.id));
  const [seconds, setSeconds] = useState(0);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ id: string; side: "before" | "after" } | null>(null);
  const [hiddenCount, setHiddenCount] = useState(0);

  useEffect(() => {
    if (pageState !== "active") { setSeconds(0); return; }
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [pageState]);

  useEffect(() => {
    if (pageState !== "active") return;
    const t = setInterval(() => {
      setParticipants(prev => {
        const speakers = prev.filter(p => p.micOn && p.role !== "listener");
        if (speakers.length === 0) return prev;
        const pick = speakers[Math.floor(Math.random() * speakers.length)];
        return prev.map(p => ({ ...p, speaking: p.id === pick.id }));
      });
    }, 2400);
    return () => clearInterval(t);
  }, [pageState]);

  const orderedVisible = useMemo(
    () => order.map(id => participants.find(p => p.id === id)!).filter(p => p && !p.hidden),
    [order, participants]
  );

  const displayItems = useMemo(() => {
    type Item = { kind: "tile"; p: Participant } | { kind: "placeholder"; colSpan: number; rowSpan: number };
    const items: Item[] = orderedVisible.map(p => ({ kind: "tile", p }));
    if (!draggingId || !dropTarget) return items;
    const dragged = orderedVisible.find(p => p.id === draggingId);
    if (!dragged) return items;
    const withoutSrc = items.filter(it => !(it.kind === "tile" && it.p.id === draggingId));
    let idx = withoutSrc.findIndex(it => it.kind === "tile" && it.p.id === dropTarget.id);
    if (idx < 0) return items;
    if (dropTarget.side === "after") idx += 1;
    withoutSrc.splice(idx, 0, { kind: "placeholder", colSpan: dragged.colSpan, rowSpan: dragged.rowSpan });
    return withoutSrc;
  }, [orderedVisible, draggingId, dropTarget]);

  const updateP = (id: string, patch: Partial<Participant>) =>
    setParticipants(prev => prev.map(p => (p.id === id ? { ...p, ...patch } : p)));

  const resize = (id: string, dCol: number, dRow: number) => {
    setParticipants(prev => autoFillRow(prev.map(p =>
      p.id === id ? {
        ...p,
        colSpan: Math.max(2, Math.min(12, p.colSpan + dCol)),
        rowSpan: Math.max(1, Math.min(6, p.rowSpan + dRow)),
      } : p
    )));
  };
  const hide = (id: string) => { updateP(id, { hidden: true }); setHiddenCount(v => v + 1); };
  const kick = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id));
    setOrder(prev => prev.filter(x => x !== id));
  };
  const focus = (id: string) => {
    setParticipants(prev => computeSpans(prev.map(p => ({ ...p, hidden: false }))));
    setOrder(prev => [id, ...prev.filter(x => x !== id)]);
  };
  const onDragStart = (id: string) => setDraggingId(id);
  const onDragOver = (id: string, side: "before" | "after") => {
    if (!draggingId || draggingId === id) return;
    setDropTarget(prev => (prev?.id === id && prev.side === side ? prev : { id, side }));
  };
  const onDragEnd = () => { setDraggingId(null); setDropTarget(null); };
  const onDrop = () => {
    if (!draggingId || !dropTarget) { onDragEnd(); return; }
    setOrder(prev => {
      const a = prev.filter(x => x !== draggingId);
      let idx = a.indexOf(dropTarget.id);
      if (idx < 0) return prev;
      if (dropTarget.side === "after") idx += 1;
      a.splice(idx, 0, draggingId);
      return a;
    });
    onDragEnd();
  };

  const loadGroup = () => {
    const g = computeSpans(groupCall.map(p => ({ ...p, hidden: false })));
    setParticipants(g);
    setOrder(g.map(p => p.id));
    setHiddenCount(0);
  };
  const loadOne = () => {
    const o = computeSpans(oneOnOne.map(p => ({ ...p, hidden: false })));
    setParticipants(o);
    setOrder(o.map(p => p.id));
    setHiddenCount(0);
  };
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  if (pageState === "active") {
    return (
      <div className="flex-1 flex flex-col bg-background overflow-hidden relative">
        <header className="h-14 shrink-0 border-b border-border flex items-center justify-between px-5 bg-card">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground grid place-items-center text-xs font-semibold">ع</div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-medium">مكالمة مع ليلى سليم</span>
              <span className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <Signal className="w-3 h-3 text-success" /> اتصال جيد · {participants.length} مشارك
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-muted-foreground tabular-nums font-mono">{mm}:{ss}</div>
            <button onClick={loadOne} className="text-[10px] px-2 py-0.5 rounded border border-border bg-card text-muted-foreground">2</button>
            <button onClick={loadGroup} className="text-[10px] px-2 py-0.5 rounded border border-border bg-card text-muted-foreground">8</button>
          </div>
        </header>

        <div className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0 p-4 overflow-y-auto"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); onDrop(); }}>
            <div className="grid gap-3 auto-rows-[92px]"
              style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}>
              {displayItems.map((it) =>
                it.kind === "placeholder" ? (
                  <div key="__ph"
                    style={{ gridColumn: `span ${it.colSpan}`, gridRow: `span ${it.rowSpan}` }}
                    className="rounded-2xl border-2 border-dashed border-drop bg-drop/5 flex items-center justify-center text-xs text-muted-foreground"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); onDrop(); }}>
                    أفلت هنا
                  </div>
                ) : (
                  <ParticipantTile key={it.p.id} p={it.p} isDragging={draggingId === it.p.id}
                    onHide={hide} onKick={kick} onFocus={focus} onResize={resize}
                    onDragStart={onDragStart} onDragOver={onDragOver} onDragEnd={onDragEnd} onDrop={onDrop} />
                )
              )}
            </div>
          </div>

          <ControlsBar
            micOn={micOn} camOn={camOn} sharing={sharing}
            onToggleMic={() => { setMicOn(v => !v); updateP("me", { micOn: !micOn }); }}
            onToggleCam={() => { setCamOn(v => !v); updateP("me", { cameraOn: !camOn }); }}
            onToggleShare={() => { setSharing(v => !v); updateP("me", { screenSharing: !sharing }); }}
            onEnd={() => setPageState("idle")}
            onToggleSide={() => {}}
            onMinimize={() => {}}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col relative">
      {(pageState === "incoming" || pageState === "outgoing") && (
        <div className="absolute inset-0 z-50">
          {pageState === "incoming" ? (
            <IncomingCallScreen name="ليلى سليم" type="audio"
              onAccept={() => { setPageState("active"); loadOne(); }}
              onDecline={() => setPageState("idle")} />
          ) : (
            <OutgoingCallScreen name="ليلى سليم"
              onCancel={() => setPageState("idle")} />
          )}
        </div>
      )}

      <div className="h-14 border-b border-border px-6 flex items-center justify-between bg-background">
        <h1 className="text-base font-semibold">المكالمات</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {callLogs.map((log) => {
          const user = users.find((u) => u.id === log.userId);
          const Icon = log.type === "incoming" ? PhoneIncoming : log.type === "outgoing" ? PhoneOutgoing : Phone;
          const iconColor = log.type === "missed" ? "text-destructive" : log.type === "incoming" ? "text-success" : "text-primary";

          return (
            <button key={log.id} className="w-full flex items-center gap-4 px-6 py-3.5 hover:bg-accent/30 transition-colors text-right">
              <div className="size-11 rounded-full bg-accent grid place-items-center text-base font-semibold shrink-0">
                {user?.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{user?.name}</span>
                  <div className="flex items-center gap-1.5">
                    {log.kind === "video" && <Video className="size-3 text-muted-foreground" />}
                    <span className="text-[11px] text-muted-foreground">{log.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Icon className={`size-3 ${iconColor}`} />
                  <span className={`text-xs ${log.type === "missed" ? "text-destructive" : "text-muted-foreground"}`}>
                    {log.type === "incoming" ? "وارد" : log.type === "outgoing" ? "صادر" : "فات"} {log.duration && `· ${log.duration}`}
                  </span>
                </div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); setPageState("outgoing"); }}
                className="size-9 rounded-full bg-primary/10 text-primary grid place-items-center hover:bg-primary/20 transition-colors shrink-0">
                <Phone className="size-4" />
              </button>
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-border flex justify-center gap-3 bg-background">
        <button onClick={() => setPageState("incoming")}
          className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground flex items-center gap-1.5">
          <PhoneIncoming className="w-3.5 h-3.5" /> واردة
        </button>
        <button onClick={() => setPageState("outgoing")}
          className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground flex items-center gap-1.5">
          <PhoneOutgoing className="w-3.5 h-3.5" /> صادرة
        </button>
        <button onClick={() => { setPageState("active"); loadOne(); }}
          className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground flex items-center gap-1.5">
          <Video className="w-3.5 h-3.5" /> مكالمة
        </button>
      </div>
    </div>
  );
}
