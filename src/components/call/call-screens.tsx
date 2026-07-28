import { Phone, PhoneOff, Video, X, Mic, ChevronDown } from "lucide-react";

export function IncomingCallScreen({
  name, role, type, onAccept, onDecline,
}: { name: string; role?: string; type: "audio" | "video"; onAccept: () => void; onDecline: () => void }) {
  return (
    <Overlay>
      <div className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground/60 mb-12">
        {type === "video" ? "مكالمة فيديو واردة" : "مكالمة صوتية واردة"}
      </div>

      <div className="relative mb-10">
        <div className="h-28 w-28 rounded-full bg-primary p-[3px]">
          <div className="h-full w-full rounded-full bg-primary/80 grid place-items-center text-3xl font-semibold text-white">
            {name.split(" ").map(w => w[0]).slice(0, 2).join("")}
          </div>
        </div>
        <div className="absolute -bottom-1 -left-1 h-7 w-7 rounded-full bg-success grid place-items-center">
          {type === "video" ? <Video className="size-3.5 text-white" /> : <Phone className="size-3.5 text-white" />}
        </div>
      </div>

      <div className="text-2xl font-semibold tracking-tight">{name}</div>
      {role && <div className="mt-1 text-sm text-muted-foreground">{role}</div>}
      <div className="mt-3 text-xs text-muted-foreground/60">حول: مراجعة عرض المشروع</div>

      <div className="mt-16 flex items-center gap-16">
        <button onClick={onDecline}
          className="flex flex-col items-center gap-3 group">
          <div className="h-14 w-14 rounded-full bg-destructive grid place-items-center group-hover:opacity-90 transition">
            <PhoneOff className="w-5 h-5 text-destructive-foreground" />
          </div>
          <span className="text-[11px] text-muted-foreground">رفض</span>
        </button>
        <button onClick={onAccept}
          className="flex flex-col items-center gap-3 group">
          <div className="h-14 w-14 rounded-full bg-success grid place-items-center group-hover:opacity-90 transition">
            {type === "video" ? <Video className="w-5 h-5 text-success-foreground" /> : <Phone className="w-5 h-5 text-success-foreground" />}
          </div>
          <span className="text-[11px] text-muted-foreground">قبول</span>
        </button>
      </div>

      {type === "audio" && (
        <button className="mt-8 text-xs text-muted-foreground/50 hover:text-foreground/70 transition-colors flex items-center gap-1.5 group">
          <Video className="w-3 h-3 group-hover:scale-110 transition-transform" />
          التبديل إلى فيديو
        </button>
      )}
    </Overlay>
  );
}

export function OutgoingCallScreen({
  name, role, onCancel,
}: { name: string; role?: string; onCancel: () => void }) {
  return (
    <Overlay>
      <div className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground/60 mb-12">مكالمة صادرة</div>

      <div className="relative mb-10">
        <div className="h-28 w-28 rounded-full bg-primary p-[3px]">
          <div className="h-full w-full rounded-full bg-primary/80 grid place-items-center text-3xl font-semibold text-white">
            {name.split(" ").map(w => w[0]).slice(0, 2).join("")}
          </div>
        </div>
      </div>

      <div className="text-2xl font-semibold tracking-tight">{name}</div>
      {role && <div className="mt-1 text-sm text-muted-foreground">{role}</div>}
      <div className="mt-4 flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-foreground/40 animate-ping" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/60" />
        </span>
        <span className="text-sm text-muted-foreground/60">جاري الاتصال...</span>
      </div>

      <button onClick={onCancel}
        className="mt-16 group">
        <div className="h-14 w-14 rounded-full bg-destructive grid place-items-center group-hover:opacity-90 transition mx-auto">
          <X className="w-5 h-5 text-destructive-foreground" />
        </div>
        <div className="mt-3 text-[11px] text-muted-foreground">إلغاء</div>
      </button>
    </Overlay>
  );
}

export function ConnectingOverlay({ label = "جاري الاتصال..." }: { label?: string }) {
  return (
    <div className="absolute inset-0 z-30 bg-background/80 flex items-center justify-center">
      <div className="flex items-center gap-3 bg-card border border-border rounded-full px-5 py-2.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-foreground/40 animate-ping" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground/60" />
        </span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

function Overlay({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 z-40 bg-background flex flex-col items-center justify-center">
      <div className="relative flex flex-col items-center">
        {children}
      </div>
    </div>
  );
}
