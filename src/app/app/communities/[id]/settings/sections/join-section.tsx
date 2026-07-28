"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  DoorOpen, HelpCircle, Copy, Plus, X, Check, Link,
  Calendar, Users, MessageSquare, Image, Save, Trash2, Send,
} from "lucide-react";
import { api, Toggle, Field, InnerTabs, Select } from "../shared";

export default function JoinSection({ communityId }: { communityId: string }) {
  const [activeTab, setActiveTab] = useState("welcome");

  const tabs = [
    { id: "welcome", label: "شاشة الترحيب" },
    { id: "screening", label: "أسئلة الانضمام" },
    { id: "invites", label: "الدعوات" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <DoorOpen className="size-6 text-primary" />
        <div>
          <h2 className="text-2xl font-medium">الانضمام</h2>
          <p className="text-sm text-muted-foreground mt-0.5">إعدادات الانضمام والدعوات والتحقق</p>
        </div>
      </div>

      <InnerTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {activeTab === "welcome" && <WelcomeTab communityId={communityId} />}
      {activeTab === "screening" && <ScreeningTab communityId={communityId} />}
      {activeTab === "invites" && <InvitesTab communityId={communityId} />}
    </div>
  );
}

function WelcomeTab({ communityId }: { communityId: string }) {
  const [enabled, setEnabled] = useState(true);
  const [welcomeMsg, setWelcomeMsg] = useState("🎉 مرحباً بك في المجتمع!");
  const [suggestedChs, setSuggestedChs] = useState(["عام"]);
  const allChannels = ["عام", "تطوير", "تصميم", "الاستراحة", "صوتي"];
  const [saving, setSaving] = useState(false);

  const toggleChannel = (ch: string) => {
    setSuggestedChs((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api(`/api/servers/${communityId}`, {
        method: "PUT",
        body: JSON.stringify({ welcomeScreenEnabled: enabled, welcomeMessage: welcomeMsg, suggestedChannels: suggestedChs }),
      });
    } catch {}
    setSaving(false);
  };

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-border p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium">شاشة الترحيب</span>
          </div>
          <Toggle checked={enabled} onChange={setEnabled} />
        </div>
      </div>

      {enabled && (
        <>
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <MessageSquare className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">رسالة الترحيب</span>
            </div>
            <textarea value={welcomeMsg} onChange={(e) => setWelcomeMsg(e.target.value)} rows={3}
              className="w-full bg-card border border-border rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-ring/30 resize-none" />
          </div>

          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Users className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">القنوات المقترحة</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {allChannels.map((ch) => {
                const selected = suggestedChs.includes(ch);
                return (
                  <button key={ch} onClick={() => toggleChannel(ch)}
                    className={cn("px-2 py-1 rounded-lg text-[10px] font-medium border transition-all",
                      selected ? "bg-primary/10 text-primary border-primary/20" : "border-border text-muted-foreground hover:border-primary/30")}>
                    # {ch}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Image className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">صورة الترحيب</span>
            </div>
            <button className="h-7 px-3 rounded-lg border border-dashed border-border text-[10px] text-muted-foreground hover:bg-accent/30">
              <Image className="size-3 inline mr-1" />إضافة صورة
            </button>
          </div>

          <div className="rounded-lg border border-border bg-card p-3 space-y-2">
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-full bg-primary/15 grid place-items-center text-primary font-medium text-sm">ر</div>
              <div>
                <p className="text-xs font-medium">اسم المجتمع</p>
                <p className="text-[9px] text-muted-foreground"># مجتمع رائع</p>
              </div>
            </div>
            <p className="text-[11px]">{welcomeMsg}</p>
            <div className="flex flex-wrap gap-1">
              {suggestedChs.map((ch) => (
                <span key={ch} className="px-1.5 py-0.5 rounded text-[9px] bg-accent/40"># {ch}</span>
              ))}
            </div>
          </div>

          <button onClick={handleSave} disabled={saving}
            className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
            {saving && <div className="size-3 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            <Save className="size-3" /> حفظ
          </button>
        </>
      )}
    </div>
  );
}

function ScreeningTab({ communityId }: { communityId: string }) {
  const [screening, setScreening] = useState(false);
  const [questions, setQuestions] = useState([
    { id: "q1", text: "كيف عرفت المجتمع؟", type: "text", required: true },
    { id: "q2", text: "ما هي مهاراتك؟", type: "select", required: false },
  ]);
  const [newText, setNewText] = useState("");
  const [newType, setNewType] = useState("text");
  const [newRequired, setNewRequired] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const typeLabels: Record<string, string> = { text: "نص", select: "اختيار", checkbox: "مربع اختيار" };
  const typeColors: Record<string, string> = {
    text: "bg-blue-500/10 text-blue-500",
    select: "bg-green-500/10 text-green-500",
    checkbox: "bg-purple-500/10 text-purple-500",
  };
  const typeOptions = [
    { value: "text", label: "نص" },
    { value: "select", label: "اختيار" },
    { value: "checkbox", label: "مربع اختيار" },
  ];

  const deleteQuestion = (id: string) => setQuestions((prev) => prev.filter((q) => q.id !== id));
  const startEdit = (q: (typeof questions)[0]) => {
    setEditId(q.id); setNewText(q.text); setNewType(q.type); setNewRequired(q.required);
  };
  const cancelEdit = () => { setEditId(null); setNewText(""); setNewType("text"); setNewRequired(false); };
  const saveQuestion = () => {
    if (!newText.trim()) return;
    if (editId) {
      setQuestions((prev) => prev.map((q) => q.id === editId ? { ...q, text: newText, type: newType, required: newRequired } : q));
      cancelEdit();
    } else {
      setQuestions((prev) => [...prev, { id: `q${Date.now()}`, text: newText, type: newType, required: newRequired }]);
      setNewText(""); setNewType("text"); setNewRequired(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-border p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="size-3.5 text-muted-foreground" />
            <span className="text-xs font-medium">أسئلة الانضمام</span>
          </div>
          <Toggle checked={screening} onChange={setScreening} />
        </div>
      </div>

      {screening && (
        <>
          {questions.length === 0 ? (
            <p className="text-[10px] text-muted-foreground text-center py-6">لا توجد أسئلة انضمام</p>
          ) : (
            <div className="rounded-lg border border-border divide-y divide-border">
              {questions.map((q) => (
                <div key={q.id} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs truncate">{q.text}</span>
                    <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-medium shrink-0", typeColors[q.type])}>{typeLabels[q.type]}</span>
                    {q.required && <span className="px-1.5 py-0.5 rounded text-[9px] bg-destructive/10 text-destructive font-medium shrink-0">إجباري</span>}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => startEdit(q)} className="h-6 px-2 rounded-lg hover:bg-accent/30 text-[10px] text-muted-foreground">تعديل</button>
                    <button onClick={() => deleteQuestion(q.id)} className="size-6 rounded-lg hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive">
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="rounded-lg border border-border p-3 space-y-3">
            <span className="text-[11px] font-medium">{editId ? "تعديل السؤال" : "إضافة سؤال جديد"}</span>
            <Field label="نص السؤال">
              <input value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="اكتب سؤال الانضمام..."
                className="w-full h-8 bg-card border border-border rounded-lg px-3 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
            </Field>
            <Field label="النوع">
              <Select value={newType} options={typeOptions} onChange={setNewType} />
            </Field>
            <label className="flex items-center gap-1.5 cursor-pointer w-fit">
              <input type="checkbox" checked={newRequired} onChange={(e) => setNewRequired(e.target.checked)} className="size-3 accent-primary" />
              <span className="text-[11px]">إجباري</span>
            </label>
            <div className="flex gap-1.5">
              <button onClick={saveQuestion} className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90">{editId ? "تحديث" : "إضافة"}</button>
              {editId && <button onClick={cancelEdit} className="h-7 px-3 rounded-lg border border-border text-[11px] hover:bg-accent/30">إلغاء</button>}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function InvitesTab({ communityId }: { communityId: string }) {
  const [invites, setInvites] = useState([
    { code: "RIPPLE2024", createdBy: "أحمد", uses: 12, maxUses: 25, expires: "بعد 7 أيام" },
    { code: "DEVLOVE", createdBy: "ليلى", uses: 5, maxUses: 10, expires: "بعد 30 يوم" },
  ]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [maxUses, setMaxUses] = useState("");
  const [expires, setExpires] = useState("7d");
  const [creating, setCreating] = useState(false);

  const expiresOptions = [
    { value: "30m", label: "30 دقيقة" }, { value: "1h", label: "ساعة" },
    { value: "12h", label: "12 ساعة" }, { value: "24h", label: "24 ساعة" },
    { value: "7d", label: "7 أيام" }, { value: "never", label: "أبداً" },
  ];

  useEffect(() => {
    api(`/api/servers/${communityId}/invites`)
      .then((res: any) => { if (Array.isArray(res) && res.length > 0) setInvites(res); })
      .catch(() => {});
  }, [communityId]);

  const copyCode = async (code: string) => {
    try { await navigator.clipboard.writeText(code); setCopiedCode(code); setTimeout(() => setCopiedCode(null), 2000); } catch {}
  };

  const createInvite = async () => {
    setCreating(true);
    try {
      const res = await api(`/api/servers/${communityId}/invites`, { method: "POST", body: JSON.stringify({ maxUses: maxUses ? Number(maxUses) : null, expires }) });
      setInvites((prev) => [...prev, res]);
    } catch {
      setInvites((prev) => [...prev, {
        code: Math.random().toString(36).substring(2, 10).toUpperCase(), createdBy: "أنت", uses: 0,
        maxUses: maxUses ? Number(maxUses) : 0,
        expires: expiresOptions.find((e) => e.value === expires)?.label || "أبداً",
      }]);
    }
    setMaxUses(""); setExpires("7d"); setCreating(false);
  };

  const deleteInvite = (code: string) => setInvites((prev) => prev.filter((i) => i.code !== code));

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-border p-3 space-y-3">
        <div className="flex items-center gap-1.5">
          <Link className="size-3.5 text-muted-foreground" />
          <span className="text-xs font-medium">إنشاء دعوة</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="الحد الأقصى">
            <input type="number" value={maxUses} onChange={(e) => setMaxUses(e.target.value)} placeholder="بدون حد"
              className="w-full h-8 bg-card border border-border rounded-lg px-3 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
          </Field>
          <Field label="انتهاء الصلاحية">
            <div className="relative">
              <Calendar className="size-3 absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <Select value={expires} options={expiresOptions} onChange={setExpires} />
            </div>
          </Field>
        </div>
        <button onClick={createInvite} disabled={creating}
          className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
          <Plus className="size-3" /> {creating ? "جاري الإنشاء..." : "إنشاء دعوة"}
        </button>
      </div>

      {invites.length > 0 ? (
        <div className="rounded-lg border border-border divide-y divide-border">
          {invites.map((inv) => (
            <div key={inv.code} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-[10px] font-medium dir-ltr">{inv.code}</span>
                <button onClick={() => copyCode(inv.code)} className="size-6 rounded hover:bg-accent grid place-items-center shrink-0">
                  {copiedCode === inv.code ? <Check className="size-3 text-success" /> : <Copy className="size-3 text-muted-foreground" />}
                </button>
              </div>
              <div className="flex items-center gap-2 text-[9px] text-muted-foreground shrink-0">
                <span>{inv.createdBy}</span>
                <span>{inv.uses}/{inv.maxUses || "∞"}</span>
                <span>{inv.expires}</span>
                <button onClick={() => deleteInvite(inv.code)} className="size-6 rounded-lg hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive">
                  <Trash2 className="size-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[10px] text-muted-foreground text-center py-6">لا توجد دعوات حتى الآن</p>
      )}
    </div>
  );
}
