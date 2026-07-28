"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import {
  Plus, Edit3, Trash2, ChevronDown, Hash, Volume2,
  Undo2, Clock, Check, X,
} from "lucide-react";
import { api } from "../shared";
import { restoredChannels } from "@/lib/ripple-data";

const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

type DeletedChannel = {
  id: string;
  name: string;
  type: "text" | "voice";
  group: string;
  deletedAt: number;
};

type ChItem = { id: string; name: string; type: "text" | "voice"; group: string };

export default function ChannelsSection({
  community,
}: {
  community: { channels: ChItem[] };
}) {
  const { id } = useParams<{ id: string }>();
  const [channels, setChannels] = useState(community.channels);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newChName, setNewChName] = useState("");
  const [newChGroup, setNewChGroup] = useState("");
  const [newChType, setNewChType] = useState<"text" | "voice">("text");
  const [showGroupPicker, setShowGroupPicker] = useState(false);
  const [showNewGroupInput, setShowNewGroupInput] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [deletedChannels, setDeletedChannels] = useState<DeletedChannel[]>([]);
  const [showDeleted, setShowDeleted] = useState(false);

  const existingGroups = [...new Set(channels.map(ch => ch.group))];

  const channelGroups = channels.reduce((acc, ch) => {
    (acc[ch.group] ??= []).push(ch);
    return acc;
  }, {} as Record<string, ChItem[]>);

  useEffect(() => {
    if (deletedChannels.length === 0) return;
    const timer = setInterval(() => {
      const now = Date.now();
      setDeletedChannels(prev => prev.filter(d => now - d.deletedAt < TWENTY_FOUR_HOURS));
    }, 1000);
    return () => clearInterval(timer);
  }, [deletedChannels.length]);

  function startEdit(ch: ChItem) {
    setEditingId(ch.id);
    setEditName(ch.name);
  }

  function saveEdit() {
    if (!editName.trim() || !editingId) return;
    setChannels(prev => prev.map(ch => ch.id === editingId ? { ...ch, name: editName.trim() } : ch));
    api(`/api/channels/${editingId}`, { method: "PUT", body: JSON.stringify({ name: editName.trim() }) }).catch(() => {});
    setEditingId(null);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  function handleDelete(chId: string) {
    const ch = channels.find(c => c.id === chId);
    if (!ch) return;
    setChannels(prev => prev.filter(c => c.id !== chId));
    setDeletedChannels(prev => [...prev, { ...ch, deletedAt: Date.now() }]);
    api(`/api/channels/${chId}`, { method: "DELETE" }).catch(() => {});
  }

  function handleRestore(deleted: DeletedChannel) {
    restoredChannels.add(deleted.id);
    setChannels(prev => [...prev, { id: deleted.id, name: deleted.name, type: deleted.type, group: deleted.group }]);
    setDeletedChannels(prev => prev.filter(d => d.id !== deleted.id));
  }

  function handleAddChannel() {
    if (!newChName.trim()) return;
    const group = newChGroup.trim() || "عام";
    const chId = "ch-" + Date.now();
    const newCh = { id: chId, name: newChName.trim(), type: newChType, group };
    setChannels(prev => [...prev, newCh]);
    api(`/api/servers/${id}/channels`, { method: "POST", body: JSON.stringify({ name: newChName, type: newChType }) }).catch(() => {});
    setNewChName("");
    setNewChGroup("");
    setNewChType("text");
    setShowAddForm(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Hash className="size-6 text-primary" />
          <div>
            <h2 className="text-2xl font-medium">الغرف</h2>
            <p className="text-sm text-muted-foreground mt-0.5">إدارة القنوات النصية والصوتية في المجتمع</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setShowDeleted(!showDeleted)}
            className={cn("size-7 rounded-lg grid place-items-center transition-colors relative",
              showDeleted ? "bg-destructive/10 text-destructive" : "hover:bg-accent text-muted-foreground")}
            title="سلة المحذوفات">
            <Trash2 className="size-3" />
            {deletedChannels.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 size-3 rounded-full bg-destructive text-[7px] font-medium text-destructive-foreground grid place-items-center">
                {deletedChannels.length}
              </span>
            )}
          </button>
          <button onClick={() => { setShowAddForm(!showAddForm); setShowDeleted(false); }}
            className={cn("h-7 px-2.5 rounded-lg text-[11px] font-medium flex items-center gap-0.5 transition-colors",
              showAddForm ? "bg-accent text-foreground" : "bg-primary text-primary-foreground hover:opacity-90")}>
            <Plus className="size-3" /> إضافة
          </button>
        </div>
      </div>

      {/* Add form */}
      {showAddForm && (
        <div className="rounded-lg bg-card border border-border">
          <div className="p-3 space-y-2.5">
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <label className="text-[10px] font-medium text-muted-foreground mb-0.5 block">المجموعة</label>
                <button type="button" onClick={() => setShowGroupPicker(!showGroupPicker)}
                  className="w-full bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs text-right flex items-center justify-between gap-1">
                  <span className={newChGroup ? "text-foreground" : "text-muted-foreground"}>{newChGroup || "اختر مجموعة"}</span>
                  <ChevronDown className="size-3 text-muted-foreground shrink-0" />
                </button>
                {showGroupPicker && (
                  <div className="absolute top-full mt-1 right-0 left-0 bg-card border border-border rounded-lg shadow-sm z-10 overflow-hidden">
                    {existingGroups.map(g => (
                      <button key={g} type="button" onClick={() => { setNewChGroup(g); setShowGroupPicker(false); setShowNewGroupInput(false); }}
                        className="w-full text-right px-2.5 py-1.5 text-xs hover:bg-accent transition-colors">
                        {g}
                      </button>
                    ))}
                    {showNewGroupInput ? (
                      <div className="p-1.5 border-t border-border">
                        <input value={newGroupName} onChange={e => setNewGroupName(e.target.value)} autoFocus
                          onKeyDown={e => { if (e.key === "Enter" && newGroupName.trim()) { setNewChGroup(newGroupName.trim()); setShowGroupPicker(false); setShowNewGroupInput(false); setNewGroupName(""); } }}
                          placeholder="اسم المجموعة"
                          className="w-full bg-background border border-border rounded-lg px-2 py-1 text-[11px] outline-none" />
                      </div>
                    ) : (
                      <button type="button" onClick={() => setShowNewGroupInput(true)}
                        className="w-full text-right px-2.5 py-1.5 text-xs text-primary hover:bg-accent transition-colors border-t border-border">
                        + جديدة
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div className="w-36">
                <label className="text-[10px] font-medium text-muted-foreground mb-0.5 block">الغرفة</label>
                <input value={newChName} onChange={e => setNewChName(e.target.value)} placeholder="اسم القناة"
                  className="w-full bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
              </div>
              <div className="w-24">
                <label className="text-[10px] font-medium text-muted-foreground mb-0.5 block">النوع</label>
                <select value={newChType} onChange={e => setNewChType(e.target.value as "text" | "voice")}
                  className="w-full bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs outline-none cursor-pointer">
                  <option value="text">نصي</option>
                  <option value="voice">صوتي</option>
                </select>
              </div>
              <button onClick={handleAddChannel} disabled={!newChName.trim()}
                className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-0.5">
                <Check className="size-3" /> إنشاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deleted section */}
      {showDeleted && deletedChannels.length > 0 && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5">
            <Trash2 className="size-3.5 text-destructive" />
            <span className="text-xs font-medium text-destructive">غرف محذوفة مؤخراً</span>
          </div>
          <div className="space-y-1">
            {deletedChannels.map(d => {
              const elapsed = Date.now() - d.deletedAt;
              const remaining = TWENTY_FOUR_HOURS - elapsed;
              const hours = Math.floor(remaining / (60 * 60 * 1000));
              const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
              return (
                <div key={d.id} className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-background border border-border">
                  <div className="flex items-center gap-2">
                    <Trash2 className="size-3.5 text-destructive shrink-0" />
                    <div>
                      <div className="text-xs font-medium">{d.name}</div>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock className="size-2.5" />
                        {hours > 0 ? `${hours}س ` : ""}{minutes}د متبقية
                      </div>
                    </div>
                  </div>
                  <button onClick={() => handleRestore(d)}
                    className="h-7 px-3 rounded-lg bg-primary/10 text-primary text-[11px] font-medium hover:bg-primary/20 transition-colors flex items-center gap-0.5">
                    <Undo2 className="size-3" /> استرجاع
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Channel groups */}
      {Object.entries(channelGroups).map(([group, chs]) => (
        <div key={group} className="space-y-1">
          <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground tracking-wider pr-1 py-1">
            <ChevronDown className="size-2.5" /> {group}
          </div>
          {chs.map(ch => (
            <div key={ch.id}>
              {editingId === ch.id ? (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-primary/30 bg-accent/20">
                  <input value={editName} onChange={e => setEditName(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter") saveEdit(); if (e.key === "Escape") cancelEdit(); }}
                    className="flex-1 bg-background border border-border rounded-lg px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
                  <button onClick={saveEdit} className="size-6 rounded-lg hover:bg-accent grid place-items-center text-primary">
                    <Check className="size-3" />
                  </button>
                  <button onClick={cancelEdit} className="size-6 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground">
                    <X className="size-3" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-accent/30 transition-colors">
                  {ch.type === "voice" ? <Volume2 className="size-3 text-muted-foreground shrink-0" /> : <Hash className="size-3 text-muted-foreground shrink-0" />}
                  <span className="flex-1 text-xs font-medium">{ch.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-lg bg-background border border-border text-muted-foreground">
                    {ch.type === "voice" ? "صوتي" : "نصي"}
                  </span>
                  <div className="flex overflow-hidden transition-all duration-200">
                    <button onClick={() => startEdit(ch)}
                      className="w-0 group-hover:w-6 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 size-6 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                      <Edit3 className="size-3" />
                    </button>
                    <button onClick={() => handleDelete(ch.id)}
                      className="w-0 group-hover:w-6 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 size-6 rounded-lg hover:bg-accent grid place-items-center text-destructive shrink-0">
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
