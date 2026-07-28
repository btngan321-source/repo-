"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Shield, GripVertical, Crown, Trash2, Bell, Star, Plus, X,
  MessageSquare, Mic, Smile, Paperclip, Hash, Check,
  Edit3, Clock, Volume2,
} from "lucide-react";
import { api } from "../shared";

const allPermIds = [
  "manage_server", "manage_roles", "view_audit", "kick", "ban",
  "send_msgs", "read_history", "manage_msgs", "embed_links", "add_reactions", "attach_files",
  "connect", "speak", "video", "stream", "mute_members", "move_members",
  "create_channels", "manage_channels", "manage_perms",
];

const permLabels: Record<string, string> = {
  manage_server: "إدارة السيرفر", manage_roles: "إدارة الرتب", view_audit: "سجل التدقيق",
  kick: "طرد الأعضاء", ban: "حظر الأعضاء", send_msgs: "إرسال الرسائل",
  read_history: "قراءة التاريخ", manage_msgs: "إدارة الرسائل", embed_links: "الروابط المضمنة",
  add_reactions: "إضافة تفاعلات", attach_files: "رفع الملفات", connect: "الاتصال",
  speak: "التحدث", video: "الكاميرا", stream: "مشاركة الشاشة",
  mute_members: "كتم الأعضاء", move_members: "نقل الأعضاء",
  create_channels: "إنشاء القنوات", manage_channels: "إدارة القنوات", manage_perms: "إدارة الصلاحيات",
};

const permGroups: { label: string; icon: typeof Shield; perms: string[] }[] = [
  { label: "عامة", icon: Shield, perms: ["manage_server", "manage_roles", "view_audit", "kick", "ban"] },
  { label: "الرسائل", icon: MessageSquare, perms: ["send_msgs", "read_history", "manage_msgs", "embed_links", "add_reactions", "attach_files"] },
  { label: "الصوتي", icon: Mic, perms: ["connect", "speak", "video", "stream", "mute_members", "move_members"] },
  { label: "القنوات", icon: Hash, perms: ["create_channels", "manage_channels", "manage_perms"] },
];

const defaultRolePerms: Record<string, string[]> = {
  مالك: allPermIds,
  مشرف: ["manage_server", "view_audit", "kick", "ban", "send_msgs", "read_history", "manage_msgs", "embed_links", "add_reactions", "attach_files", "connect", "speak", "video", "stream", "mute_members", "move_members", "manage_channels", "manage_perms"],
  "مشرف محتوى": ["send_msgs", "read_history", "manage_msgs", "embed_links", "add_reactions", "attach_files", "connect", "speak"],
  عضو: ["send_msgs", "read_history", "embed_links", "add_reactions", "attach_files", "connect", "speak"],
};

const defaultNotifs: Record<string, { ping: boolean; sound: boolean; desktop: boolean }> = {
  مالك: { ping: true, sound: true, desktop: true },
  مشرف: { ping: true, sound: true, desktop: true },
  "مشرف محتوى": { ping: true, sound: false, desktop: false },
  عضو: { ping: false, sound: false, desktop: false },
};

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={cn("relative h-5 w-9 rounded-full transition-colors shrink-0", checked ? "bg-primary" : "bg-border")}>
      <div className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-all", checked ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

// Channel-relevant perms (subset for room overrides)
const chPermGroups: { label: string; icon: typeof Shield; perms: string[] }[] = [
  { label: "الرسائل", icon: MessageSquare, perms: ["send_msgs", "read_history", "manage_msgs", "embed_links", "add_reactions", "attach_files"] },
  { label: "الصوتي", icon: Mic, perms: ["connect", "speak", "video", "stream", "mute_members", "move_members"] },
  { label: "القنوات", icon: Hash, perms: ["manage_channels"] },
];

const chPermLabels: Record<string, string> = {
  send_msgs: "إرسال الرسائل", read_history: "قراءة التاريخ", manage_msgs: "إدارة الرسائل",
  embed_links: "الروابط المضمنة", add_reactions: "إضافة تفاعلات", attach_files: "رفع الملفات",
  connect: "الاتصال", speak: "التحدث", video: "الكاميرا", stream: "مشاركة الشاشة",
  mute_members: "كتم الأعضاء", move_members: "نقل الأعضاء",
  manage_channels: "إدارة القناة",
};

export default function RolesSection({ communityId, channels }: { communityId: string; channels: { id: string; name: string; type: string; group: string }[] }) {
  const [xpExpanded, setXpExpanded] = useState(true);
  const [roles, setRoles] = useState([
    { name: "مالك", color: "#38bdf8", members: 1, position: 100, icon: Crown },
    { name: "مشرف", color: "#22c55e", members: 3, position: 80, icon: Shield },
    { name: "مشرف محتوى", color: "#a855f7", members: 2, position: 60, icon: Shield },
    { name: "عضو", color: "#6b7280", members: 0, position: 1, icon: null },
  ]);
  const [rolePerms, setRolePerms] = useState<Record<string, string[]>>(defaultRolePerms);
  const [roleNotifs, setRoleNotifs] = useState<Record<string, { ping: boolean; sound: boolean; desktop: boolean }>>(defaultNotifs);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [chPermsOpen, setChPermsOpen] = useState<string | null>(null); // channelId
  const [roleChPerms, setRoleChPerms] = useState<Record<string, Record<string, Record<string, "allow" | "deny">>>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleColor, setNewRoleColor] = useState("#6366f1");

  const [xpEnabled, setXpEnabled] = useState(true);
  const [xpMsg, setXpMsg] = useState(15);
  const [xpVoice, setXpVoice] = useState(5);
  const [xpReaction, setXpReaction] = useState(2);
  const [xpFile, setXpFile] = useState(10);
  const [cooldown, setCooldown] = useState(60);
  const [autoRoles, setAutoRoles] = useState<{ level: number; role: string }[]>([
    { level: 5, role: "عضو" }, { level: 15, role: "مشرف محتوى" }, { level: 30, role: "مشرف" },
  ]);
  const [newLevel, setNewLevel] = useState("");
  const [newLevelRole, setNewLevelRole] = useState("");

  function togglePerm(role: string, permId: string) {
    setRolePerms(prev => {
      const current = prev[role] || [];
      const next = current.includes(permId) ? current.filter(p => p !== permId) : [...current, permId];
      return { ...prev, [role]: next };
    });
  }

  function toggleNotif(role: string, key: "ping" | "sound" | "desktop") {
    setRoleNotifs(prev => ({ ...prev, [role]: { ...prev[role], [key]: !prev[role]?.[key] } }));
  }

  function toggleChPerm(role: string, chId: string, permId: string) {
    setRoleChPerms(prev => {
      const roleData = prev[role] || {};
      const chData = roleData[chId] || {};
      if (chData[permId] === "allow") {
        return { ...prev, [role]: { ...roleData, [chId]: { ...chData, [permId]: "deny" as const } } };
      }
      if (chData[permId] === "deny") {
        const { [permId]: _, ...rest } = chData;
        const cleaned = Object.keys(rest).length > 0
          ? { ...prev, [role]: { ...roleData, [chId]: rest } }
          : (() => { const { [chId]: _, ...chRest } = roleData; return Object.keys(chRest).length > 0 ? { ...prev, [role]: chRest } : (() => { const { [role]: _, ...pRest } = prev; return pRest; })(); })();
        return cleaned;
      }
      return { ...prev, [role]: { ...roleData, [chId]: { ...chData, [permId]: "allow" as const } } };
    });
  }

  function resetRoleChPerms(role: string, chId: string) {
    setRoleChPerms(prev => {
      const roleData = prev[role] || {};
      const { [chId]: _, ...rest } = roleData;
      if (Object.keys(rest).length > 0) return { ...prev, [role]: rest };
      const { [role]: __, ...pRest } = prev;
      return pRest;
    });
  }

  function getChPermCount(role: string, chId: string) {
    const chData = roleChPerms[role]?.[chId];
    return chData ? Object.keys(chData).length : 0;
  }

  function handleDragStart(i: number) { setDragIndex(i); }
  function handleDragOver(e: React.DragEvent, i: number) {
    e.preventDefault();
    if (dragIndex === null || dragIndex === i) return;
    setRoles(prev => { const next = [...prev]; const [moved] = next.splice(dragIndex, 1); next.splice(i, 0, moved); return next; });
    setDragIndex(i);
  }
  function handleDrop() { setDragIndex(null); }

  function updateRole(oldName: string, patch: Partial<(typeof roles)[number]>) {
    setRoles(prev => prev.map(r => r.name === oldName ? { ...r, ...patch } : r));
  }

  function updateRoleName(oldName: string, newName: string) {
    if (oldName === newName || !newName.trim()) return;
    setRoles(prev => prev.map(r => r.name === oldName ? { ...r, name: newName } : r));
    setRolePerms(prev => { const { [oldName]: _, ...rest } = prev; return { ...rest, [newName]: _ }; });
    setRoleNotifs(prev => { const { [oldName]: _, ...rest } = prev; return { ...rest, [newName]: _ }; });
    setSelectedRole(newName);
  }

  function deleteRole(name: string) {
    if (name === "مالك") return;
    setRoles(prev => prev.filter(r => r.name !== name));
    setRolePerms(prev => { const { [name]: _, ...rest } = prev; return rest; });
    setRoleNotifs(prev => { const { [name]: _, ...rest } = prev; return rest; });
    setSelectedRole(null);
  }

  function startEdit(role: (typeof roles)[number]) {
    setEditingId(role.name);
    setEditName(role.name);
  }

  function saveEdit() {
    if (!editName.trim() || !editingId) return;
    updateRoleName(editingId, editName.trim());
    setEditingId(null);
  }

  function cancelEdit() {
    setEditingId(null);
  }

  function addRole() {
    if (!newRoleName.trim()) return;
    const newRole = { name: newRoleName.trim(), color: newRoleColor, members: 0, position: 1, icon: null as typeof Shield | null };
    setRoles(prev => [...prev, newRole]);
    setRolePerms(prev => ({ ...prev, [newRole.name]: ["send_msgs", "read_history", "connect", "speak"] }));
    setRoleNotifs(prev => ({ ...prev, [newRole.name]: { ping: false, sound: false, desktop: false } }));
    setNewRoleName("");
    setNewRoleColor("#6366f1");
    setShowAddForm(false);
  }

  function addAutoRole() {
    const level = Number(newLevel);
    if (!level || level <= 0 || !newLevelRole) return;
    if (autoRoles.some(ar => ar.level === level)) return;
    setAutoRoles(prev => [...prev, { level, role: newLevelRole }].sort((a, b) => a.level - b.level));
    setNewLevel(""); setNewLevelRole("");
  }

  function removeAutoRole(level: number) { setAutoRoles(prev => prev.filter(ar => ar.level !== level)); }

  useEffect(() => {
    const timer = setTimeout(async () => {
      await api(`/api/servers/${communityId}/xp-config`, { method: "PUT", body: JSON.stringify({ enabled: xpEnabled, xp_msg: xpMsg, xp_voice: xpVoice, xp_reaction: xpReaction, xp_file: xpFile, cooldown, auto_roles: autoRoles }) }).catch(() => {});
    }, 500);
    return () => clearTimeout(timer);
  }, [xpEnabled, xpMsg, xpVoice, xpReaction, xpFile, cooldown, autoRoles, communityId]);

  const maxScaleLevel = Math.max(...autoRoles.map(ar => ar.level), 50);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Shield className="size-6 text-primary" />
          <div>
            <h2 className="text-2xl font-medium">الرتب والصلاحيات</h2>
            <p className="text-sm text-muted-foreground mt-0.5">إنشاء الرتب وتحديد صلاحيات كل رتبة في المجتمع</p>
          </div>
        </div>
        <div className="flex items-center gap-1 relative">
          <div className="relative">
            <button onClick={() => { setXpExpanded(!xpExpanded); setShowAddForm(false); }}
              className={cn("h-7 px-2.5 rounded-lg text-[11px] font-medium flex items-center gap-0.5 transition-colors",
                xpExpanded ? "bg-accent text-foreground" : "hover:bg-accent text-muted-foreground")}>
              <Star className="size-3" /> تطور
            </button>
            {xpExpanded && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setXpExpanded(false)} />
                <div className="absolute left-0 top-full mt-1 w-[340px] bg-card border border-border rounded-lg shadow-sm z-20 p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium">تطور الرتب</span>
                    <div onClick={e => e.stopPropagation()}><Toggle checked={xpEnabled} onChange={setXpEnabled} /></div>
                  </div>
                  {xpEnabled && (
                    <>
                      <div className="grid grid-cols-5 gap-1.5">
                        {[
                          { icon: MessageSquare, label: "رسالة", xp: xpMsg, set: setXpMsg },
                          { icon: Mic, label: "صوت/د", xp: xpVoice, set: setXpVoice },
                          { icon: Smile, label: "تفاعل", xp: xpReaction, set: setXpReaction },
                          { icon: Paperclip, label: "ملف", xp: xpFile, set: setXpFile },
                          { icon: Clock, label: "تهدئة", xp: cooldown, set: setCooldown },
                        ].map(({ icon: Icon, label, xp, set }) => (
                          <div key={label} className="space-y-0.5">
                            <label className="text-[9px] text-muted-foreground flex items-center gap-0.5">
                              <Icon className="size-2.5" /> {label}
                            </label>
                            <input type="number" min={0} value={xp} onChange={e => set(Math.max(0, Number(e.target.value)))}
                              className="w-full bg-background border border-border rounded px-1.5 py-1 text-[11px] outline-none focus:ring-2 focus:ring-ring/30 text-center" />
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="relative h-8 bg-accent/30 rounded-lg mb-3" dir="ltr">
                          <div className="absolute inset-0">
                            {autoRoles.map(ar => {
                              const pct = (ar.level / maxScaleLevel) * 100;
                              return (
                                <div key={ar.level} className="absolute top-0 flex flex-col items-center" style={{ left: `${pct}%`, transform: "translateX(-50%)" }}>
                                  <div className="size-2 rounded-full bg-primary border-2 border-background" />
                                  <div className="text-[7px] text-muted-foreground mt-0.5 whitespace-nowrap leading-tight">{ar.level}<br/>{ar.role}</div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        <div className="space-y-0.5 max-h-36 overflow-y-auto">
                          {autoRoles.map(ar => (
                            <div key={ar.level} className="flex items-center justify-between px-2 py-1 rounded-lg border border-border hover:bg-accent/20 transition-colors">
                              <div className="flex items-center gap-1.5">
                                <Star className="size-2.5 text-muted-foreground" />
                                <span className="text-[11px]">المستوى {ar.level}</span>
                                <span className="text-[9px] text-muted-foreground">←</span>
                                <span className="text-[11px] font-medium">{ar.role}</span>
                              </div>
                              <button onClick={() => removeAutoRole(ar.level)} className="text-muted-foreground hover:text-destructive transition-colors">
                                <X className="size-2.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 pt-2 border-t border-border mt-1.5">
                          <input type="number" min={1} placeholder="المستوى" value={newLevel} onChange={e => setNewLevel(e.target.value)}
                            className="w-16 bg-background border border-border rounded px-1.5 py-1 text-[11px] outline-none focus:ring-2 focus:ring-ring/30" />
                          <select value={newLevelRole} onChange={e => setNewLevelRole(e.target.value)}
                            className="bg-background border border-border rounded px-1.5 py-1 text-[11px] outline-none focus:ring-2 focus:ring-ring/30 cursor-pointer">
                            <option value="">الرتبة</option>
                            {roles.filter(r => r.name !== "مالك").map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                          </select>
                          <button onClick={addAutoRole} disabled={!newLevel || !newLevelRole || Number(newLevel) <= 0}
                            className="h-6 px-2 rounded-lg bg-primary text-primary-foreground text-[10px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-0.5">
                            <Plus className="size-2.5" /> إضافة
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                  {!xpEnabled && (
                    <p className="text-[10px] text-muted-foreground py-2 text-center">تم تعطيل نظام تطور الرتب</p>
                  )}
                </div>
              </>
            )}
          </div>
          <button onClick={() => { setShowAddForm(!showAddForm); setXpExpanded(false); }}
            className={cn("h-7 px-2.5 rounded-lg text-[11px] font-medium flex items-center gap-0.5 transition-colors",
              showAddForm ? "bg-accent text-foreground" : "bg-primary text-primary-foreground hover:opacity-90")}>
            <Plus className="size-3" /> إضافة
          </button>
        </div>
      </div>

      {/* Add form */}
      {showAddForm && (
        <div className="rounded-lg bg-card border border-border p-3 space-y-2.5">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label className="text-[10px] font-medium text-muted-foreground mb-0.5 block">الرتبة</label>
              <input value={newRoleName} onChange={e => setNewRoleName(e.target.value)} placeholder="اسم الرتبة"
                className="w-full bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
            </div>
            <div>
              <label className="text-[10px] font-medium text-muted-foreground mb-0.5 block">اللون</label>
              <div className="flex items-center gap-1">
                <input type="color" value={newRoleColor}
                  onChange={e => setNewRoleColor(e.target.value)}
                  className="size-7 rounded-lg border border-border cursor-pointer bg-transparent p-0.5" />
                <div className="size-5 rounded-full border border-border" style={{ backgroundColor: newRoleColor }} />
              </div>
            </div>
            <button onClick={addRole} disabled={!newRoleName.trim()}
              className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-0.5">
              <Check className="size-3" /> إنشاء
            </button>
          </div>
        </div>
      )}

      {/* Role list */}
      <div className="space-y-1">
        {roles.map((role, i) => (
          <div key={role.name}>
            {editingId === role.name ? (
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
              <div draggable onDragStart={() => handleDragStart(i)}
                onDragOver={e => handleDragOver(e, i)} onDrop={handleDrop} onDragEnd={handleDrop}
                onClick={() => setSelectedRole(selectedRole === role.name ? null : role.name)}
                className={cn("flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors group cursor-pointer select-none",
                  selectedRole === role.name ? "border-primary/30 bg-primary/5" : "border-border hover:bg-accent/30")}>
                <GripVertical className="size-3 text-muted-foreground cursor-grab shrink-0" />
                <div className="size-2.5 rounded-full shrink-0" style={{ backgroundColor: role.color }} />
                {role.icon && <role.icon className="size-3 shrink-0" style={{ color: role.color }} />}
                <span className="flex-1 text-xs font-medium">{role.name}</span>
                <span className="text-[10px] text-muted-foreground">{role.members} عضو</span>
                <div className="flex overflow-hidden transition-all duration-200">
                  <button onClick={e => { e.stopPropagation(); startEdit(role); }}
                    className="w-0 group-hover:w-6 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 size-6 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground shrink-0">
                    <Edit3 className="size-3" />
                  </button>
                  {role.name !== "مالك" && (
                    <button onClick={e => { e.stopPropagation(); deleteRole(role.name); }}
                      className="w-0 group-hover:w-6 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-200 size-6 rounded-lg hover:bg-accent grid place-items-center text-destructive shrink-0">
                      <Trash2 className="size-3" />
                    </button>
                  )}
                </div>
              </div>
            )}
            {selectedRole === role.name && (
              <div className="mt-1 space-y-1">
                {/* Role config: color + position */}
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input type="color" value={role.color}
                        onChange={e => updateRole(role.name, { color: e.target.value })}
                        className="size-7 rounded-lg border border-border cursor-pointer bg-transparent p-0.5" />
                      <div className="size-5 rounded-full border border-border" style={{ backgroundColor: role.color }} />
                      <span className="text-xs text-muted-foreground">اللون</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-muted-foreground">الموقع</span>
                      <input type="range" min={1} max={100} value={role.position}
                        onChange={e => updateRole(role.name, { position: Number(e.target.value) })}
                        className="w-20 h-1 bg-border rounded-full appearance-none cursor-pointer accent-primary" />
                      <span className="tabular-nums text-muted-foreground w-5">{role.position}</span>
                    </div>
                  </div>
                </div>

                {/* Permissions */}
                <div className="rounded-lg border border-border p-3">
                  <div className="space-y-3">
                    {permGroups.map(group => (
                      <div key={group.label}>
                        <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground border-b border-border pb-1 mb-1">
                          <group.icon className="size-3" /> {group.label}
                        </div>
                        <div className="space-y-0.5">
                          {group.perms.map(permId => {
                            const enabled = (rolePerms[role.name] || []).includes(permId);
                            return (
                              <div key={permId} className="flex items-center justify-between px-2 py-1 rounded-lg hover:bg-accent/20 transition-colors">
                                <div className="flex items-center gap-1.5">
                                  <group.icon className="size-2.5 text-muted-foreground" />
                                  <span className="text-xs">{permLabels[permId]}</span>
                                </div>
                                <Toggle checked={enabled} onChange={() => togglePerm(role.name, permId)} />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notifications */}
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
                    <Bell className="size-3" /> الإشعارات
                  </div>
                  {([{ key: "ping", label: "@منشن" }, { key: "sound", label: "صوت" }, { key: "desktop", label: "سطح المكتب" }] as const).map(({ key, label }) => (
                    <div key={key} className="flex items-center justify-between px-2 py-1 rounded-lg hover:bg-accent/20 transition-colors">
                      <span className="text-xs">{label}</span>
                      <Toggle checked={roleNotifs[role.name]?.[key] ?? false} onChange={() => toggleNotif(role.name, key)} />
                    </div>
                  ))}
                </div>

                {/* Channel permissions */}
                <div className="rounded-lg border border-border overflow-hidden">
                  <div className="px-3 py-2 text-xs font-medium text-muted-foreground border-b border-border flex items-center gap-1.5">
                    <Shield className="size-3" /> صلاحيات الغرف
                  </div>
                  <div className="space-y-0.5 p-1.5">
                    {channels.map(ch => {
                      const count = getChPermCount(role.name, ch.id);
                      return (
                        <div key={ch.id}>
                          <button onClick={() => setChPermsOpen(chPermsOpen === ch.id ? null : ch.id)}
                            className={cn("w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors",
                              chPermsOpen === ch.id ? "bg-accent" : "hover:bg-accent/30")}>
                            {ch.type === "voice" ? <Volume2 className="size-3 text-muted-foreground shrink-0" /> : <Hash className="size-3 text-muted-foreground shrink-0" />}
                            <span className="text-xs flex-1 text-right">{ch.name}</span>
                            {count > 0 ? (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary">{count} معدلة</span>
                            ) : (
                              <span className="text-[10px] text-muted-foreground/60">افتراضي</span>
                            )}
                          </button>
                          {chPermsOpen === ch.id && (
                            <div className="px-3 pb-2 pt-1 space-y-1 border-t border-border mt-0.5">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[10px] font-medium text-muted-foreground">تعديل الصلاحيات في {ch.name}</span>
                                <button onClick={() => resetRoleChPerms(role.name, ch.id)}
                                  className="text-[9px] text-muted-foreground hover:text-foreground transition-colors">
                                  إعادة تعيين
                                </button>
                              </div>
                              {chPermGroups.map(group => (
                                <div key={group.label}>
                                  <div className="flex items-center gap-1 text-[9px] font-medium text-muted-foreground border-b border-border pb-0.5 mb-0.5">
                                    <group.icon className="size-2" /> {group.label}
                                  </div>
                                  <div className="space-y-0.5">
                                    {group.perms.map(permId => {
                                      const override = roleChPerms[role.name]?.[ch.id]?.[permId];
                                      const isOverridden = !!override;
                                      return (
                                        <div key={permId} className="flex items-center justify-between px-2 py-0.5 rounded hover:bg-accent/20 transition-colors">
                                          <div className="flex items-center gap-1">
                                            <group.icon className="size-2 text-muted-foreground" />
                                            <span className="text-[10px]">{chPermLabels[permId]}</span>
                                            {!isOverridden && <span className="text-[8px] text-muted-foreground/60">(عام)</span>}
                                          </div>
                                          <div className="flex items-center gap-1">
                                            {override === "deny" && <span className="text-[8px] text-destructive">ممنوع</span>}
                                            {override === "allow" && <span className="text-[8px] text-primary">مسموح</span>}
                                            <button onClick={() => toggleChPerm(role.name, ch.id, permId)}
                                              className={cn("relative h-3.5 w-6 rounded-full transition-colors shrink-0",
                                                !isOverridden ? "bg-muted" : override === "allow" ? "bg-primary" : "bg-destructive")}>
                                              <div className={cn("absolute top-[2px] size-[10px] rounded-full bg-white shadow-sm transition-all",
                                                !isOverridden ? "left-[2px]" : override === "allow" ? "left-[13px]" : "left-[2px]")} />
                                            </button>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
