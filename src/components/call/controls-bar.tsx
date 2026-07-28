import { Mic, MicOff, Video, VideoOff, MonitorUp, PhoneOff, Volume2, Settings, Users, Minimize2 } from "lucide-react";

type Props = {
  micOn: boolean; camOn: boolean; sharing: boolean;
  onToggleMic: () => void; onToggleCam: () => void; onToggleShare: () => void;
  onEnd: () => void;
  onToggleSide: () => void;
  onMinimize: () => void;
};

export function ControlsBar({ micOn, camOn, sharing, onToggleMic, onToggleCam, onToggleShare, onEnd, onToggleSide, onMinimize }: Props) {
  return (
    <div className="pointer-events-none absolute bottom-6 inset-x-0 flex justify-center z-30">
      <div className="pointer-events-auto bg-card border border-border rounded-full px-2 py-2 flex items-center gap-1.5">
        <ControlBtn active={micOn} onClick={onToggleMic} label={micOn ? "كتم" : "تفعيل الميكروفون"}>
          {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
        </ControlBtn>
        <ControlBtn active={camOn} onClick={onToggleCam} label={camOn ? "إيقاف الكاميرا" : "تشغيل الكاميرا"}>
          {camOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
        </ControlBtn>
        <ControlBtn active={sharing} onClick={onToggleShare} label="مشاركة الشاشة" highlight={sharing}>
          <MonitorUp className="w-4 h-4" />
        </ControlBtn>

        <div className="w-px h-6 bg-border mx-1" />

        <ControlBtn active onClick={() => {}} label="السماعة">
          <Volume2 className="w-4 h-4" />
        </ControlBtn>
        <ControlBtn active onClick={onToggleSide} label="المشاركون">
          <Users className="w-4 h-4" />
        </ControlBtn>
        <ControlBtn active onClick={() => {}} label="الإعدادات">
          <Settings className="w-4 h-4" />
        </ControlBtn>
        <ControlBtn active onClick={onMinimize} label="تصغير">
          <Minimize2 className="w-4 h-4" />
        </ControlBtn>

        <div className="w-px h-6 bg-border mx-1" />

        <button onClick={onEnd}
          className="h-10 px-5 rounded-full bg-destructive text-destructive-foreground flex items-center gap-2 hover:opacity-90 transition">
          <PhoneOff className="w-4 h-4" />
          <span className="text-sm">إنهاء</span>
        </button>
      </div>
    </div>
  );
}

function ControlBtn({ active, highlight, onClick, label, children }: { active: boolean; highlight?: boolean; onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button onClick={onClick} title={label}
      className={[
        "h-10 w-10 grid place-items-center rounded-full transition-colors",
        highlight ? "bg-success/20 text-success" :
        active ? "bg-card hover:bg-border text-foreground" :
        "bg-destructive/15 text-destructive",
      ].join(" ")}>
      {children}
    </button>
  );
}
