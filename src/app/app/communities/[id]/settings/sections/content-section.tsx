"use client";

import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import {
  Image,
  Sticker,
  Music,
  Plus,
  X,
  Play,
  Trash2,
  Upload,
  Volume2,
} from "lucide-react";
import { api, Card, InnerTabs } from "../shared";

export default function ContentSection({ communityId }: { communityId: string }) {
  const [activeTab, setActiveTab] = useState("emoji");

  const tabs = [
    { id: "emoji", label: "إيموجي", icon: <Image className="size-4" /> },
    { id: "stickers", label: "ملصقات", icon: <Sticker className="size-4" /> },
    { id: "soundboard", label: "Soundboard", icon: <Music className="size-4" /> },
  ];

  return (
    <div dir="rtl" className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Image className="size-6 text-primary" />
        <h2 className="text-2xl font-medium">المحتوى</h2>
      </div>

      <InnerTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {activeTab === "emoji" && <EmojiTab communityId={communityId} />}
      {activeTab === "stickers" && <StickersTab communityId={communityId} />}
      {activeTab === "soundboard" && <SoundboardTab communityId={communityId} />}
    </div>
  );
}

function EmojiTab({ communityId }: { communityId: string }) {
  const [emojis, setEmojis] = useState([
    { id: "e1", name: "ripple", url: "" },
    { id: "e2", name: "cool", url: "" },
  ]);
  const fileRef = useRef<HTMLInputElement>(null);

  const removeEmoji = (id: string) => {
    setEmojis((prev) => prev.filter((e) => e.id !== id));
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    e.target.value = "";
  };

  const hue = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % 360;
  };

  return (
    <div className="space-y-4">
      {emojis.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <Image className="size-10 mb-3 opacity-40" />
          <p className="text-sm">لا توجد رموز مخصصة بعد</p>
        </div>
      ) : (
        <div className="grid grid-cols-6 gap-3">
          {emojis.map((emo) => (
            <div key={emo.id} className="relative group flex flex-col items-center gap-1">
              {emo.url ? (
                <img
                  src={emo.url}
                  alt={emo.name}
                  className="size-12 rounded-lg bg-card border border-border object-contain"
                />
              ) : (
                <div
                  className="size-12 rounded-lg flex items-center justify-center text-lg font-medium text-white"
                  style={{
                    background: `linear-gradient(135deg, hsl(${hue(emo.id)}, 70%, 60%), hsl(${(hue(emo.id) + 40) % 360}, 70%, 50%))`,
                  }}
                >
                  {emo.name[0].toUpperCase()}
                </div>
              )}
              <span className="text-[11px] text-muted-foreground truncate w-full text-center leading-tight">
                {emo.name}
              </span>
              <button
                onClick={() => removeEmoji(emo.id)}
                className="absolute -top-1.5 -right-1.5 size-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="size-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />
      <button
        onClick={() => fileRef.current?.click()}
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border text-sm font-medium hover:bg-accent/30 w-full justify-center"
      >
        <Plus className="size-4" />
        إضافة إيموجي
      </button>
    </div>
  );
}

function StickersTab({ communityId }: { communityId: string }) {
  const [stickers, setStickers] = useState([
    { id: "s1", name: "wave", pack: "ترحيب", emoji: "👋" },
    { id: "s2", name: "fire", pack: "ترحيب", emoji: "🔥" },
  ]);
  const fileRef = useRef<HTMLInputElement>(null);

  const removeSticker = (id: string) => {
    setStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    e.target.value = "";
  };

  const grouped = stickers.reduce((acc, s) => {
    if (!acc[s.pack]) acc[s.pack] = [];
    acc[s.pack].push(s);
    return acc;
  }, {} as Record<string, typeof stickers>);

  return (
    <div className="space-y-6">
      {stickers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <Sticker className="size-10 mb-3 opacity-40" />
          <p className="text-sm">لا توجد ملصقات مخصصة بعد</p>
        </div>
      ) : (
        Object.entries(grouped).map(([packName, items]) => (
          <div key={packName}>
            <h4 className="text-sm font-medium mb-3">{packName}</h4>
            <div className="grid grid-cols-4 gap-4">
              {items.map((st) => (
                <div key={st.id} className="relative group flex flex-col items-center gap-1.5">
                  <div className="size-20 rounded-lg bg-card border border-border flex items-center justify-center text-3xl">
                    {st.emoji}
                  </div>
                  <span className="text-[11px] text-muted-foreground truncate w-full text-center leading-tight">
                    {st.name}
                  </span>
                  <button
                    onClick={() => removeSticker(st.id)}
                    className="absolute -top-1.5 -right-1.5 size-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />
      <button
        onClick={() => fileRef.current?.click()}
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border text-sm font-medium hover:bg-accent/30 w-full justify-center"
      >
        <Plus className="size-4" />
        إضافة ملصق
      </button>
    </div>
  );
}

function SoundboardTab({ communityId }: { communityId: string }) {
  const [sounds, setSounds] = useState([
    { id: "sb1", name: "Air Horn", duration: "0:03", size: "156 KB", volume: 80 },
    { id: "sb2", name: "Laugh", duration: "0:02", size: "98 KB", volume: 60 },
  ]);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const removeSound = (id: string) => {
    setSounds((prev) => prev.filter((s) => s.id !== id));
  };

  const updateVolume = (id: string, volume: number) => {
    setSounds((prev) =>
      prev.map((s) => (s.id === id ? { ...s, volume } : s))
    );
  };

  const handlePlay = (id: string) => {
    setPlayingId(id);
    setTimeout(() => setPlayingId(null), 1000);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    e.target.value = "";
  };

  return (
    <div className="space-y-4">
      {sounds.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <Music className="size-10 mb-3 opacity-40" />
          <p className="text-sm">لا توجد أصوات مخصصة بعد</p>
        </div>
      ) : (
        <div className="space-y-2">
          {sounds.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border hover:bg-accent/30"
            >
              <button
                onClick={() => handlePlay(s.id)}
                className={cn(
                  "size-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                  playingId === s.id
                    ? "bg-primary text-primary-foreground animate-pulse"
                    : "bg-accent text-muted-foreground hover:bg-primary hover:text-primary-foreground"
                )}
              >
                {playingId === s.id ? (
                  <span className="text-[10px] font-medium">playing...</span>
                ) : (
                  <Play className="size-4" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{s.name}</p>
              </div>

              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-primary/10 text-primary shrink-0">
                {s.duration}
              </span>
              <span className="text-xs text-muted-foreground shrink-0">
                {s.size}
              </span>

              <div className="flex items-center gap-1.5 shrink-0 w-28">
                <Volume2 className="size-3.5 text-muted-foreground" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={s.volume}
                  onChange={(e) => updateVolume(s.id, Number(e.target.value))}
                  className="w-full h-1 bg-border rounded-full appearance-none cursor-pointer accent-primary
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-sm"
                />
              </div>

              <button
                onClick={() => removeSound(s.id)}
                className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive shrink-0"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={handleUpload}
      />
      <button
        onClick={() => fileRef.current?.click()}
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border text-sm font-medium hover:bg-accent/30 w-full justify-center"
      >
        <Plus className="size-4" />
        إضافة صوت
      </button>
    </div>
  );
}
