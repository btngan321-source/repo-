"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import {
  Shield, Plus, X, Check, Zap, Trash2,
  Users, Hash, Clock, Flag,
  Eye, Repeat,
  UserPlus, UserX, MessageCircle,
  Bot, Key, Send, Sparkles, Settings, FileText,
} from "lucide-react";

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={cn("relative h-5 w-9 rounded-full transition-colors shrink-0", checked ? "bg-primary" : "bg-border")}>
      <div className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-all", checked ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

const categories = [
  { id: "mod", label: "المراقبة", icon: Shield },
  { id: "ai", label: "AI", icon: Bot },
  { id: "welcome", label: "الترحيب", icon: UserPlus },
  { id: "auto", label: "الردود التلقائية", icon: Repeat },
  { id: "sched", label: "المجدول", icon: Clock },
];

export default function AutomationSection() {
  const { id } = useParams<{ id: string }>();
  const communityId = id;
  const [activeCategory, setActiveCategory] = useState("mod");

  const [autoResponders, setAutoResponders] = useState<{ keyword: string; reply: string; id: string }[]>([
    { keyword: "مرحبا", reply: "أهلاً بك في السيرفر!", id: "ar1" },
    { keyword: "المطور", reply: "يمكنك التواصل مع الإدارة", id: "ar2" },
  ]);
  const [newKeyword, setNewKeyword] = useState("");
  const [newReply, setNewReply] = useState("");

  const [scheduled, setScheduled] = useState<{ id: string; name: string; channel: string; cron: string; message: string; enabled: boolean }[]>([
    { id: "s1", name: "صباح الخير", channel: "عام", cron: "كل يوم ٩ص", message: "صباح الخير أعضاء السيرفر! ☀️", enabled: true },
    { id: "s2", name: "تقرير أسبوعي", channel: "سجل", cron: "كل جمعة ١٢م", message: "هذا التقرير الأسبوعي...", enabled: false },
  ]);

  const [aiApiKey, setAiApiKey] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("أنت مساعد ذكي لإدارة السيرفر. يمكنك الرد على الأسئلة وتعديل الإعدادات.");
  const [aiChat, setAiChat] = useState<{ role: "user" | "ai"; text: string }[]>([]);
  const [aiChatInput, setAiChatInput] = useState("");
  const [filteredWords, setFilteredWords] = useState(["سبام", "إعلان", "رابط"]);
  const [newFilterWord, setNewFilterWord] = useState("");

  const [wordFilterLevel, setWordFilterLevel] = useState<1 | 2 | 3>(1);
  const [forbiddenWords, setForbiddenWords] = useState<string[]>([]);
  const [newForbiddenWord, setNewForbiddenWord] = useState("");

  const [aiPermissions, setAiPermissions] = useState<string[]>(["read_messages", "send_messages"]);
  const [aiTasks, setAiTasks] = useState<string[]>(["moderation"]);
  const [aiSettingsAccess, setAiSettingsAccess] = useState<string[]>(["automation"]);
  const [aiRules, setAiRules] = useState<string[]>([]);
  const [newRule, setNewRule] = useState("");
  const [aiConditions, setAiConditions] = useState<{ id: string; if: string; then: string }[]>([]);
  const [newConditionIf, setNewConditionIf] = useState("");
  const [newConditionThen, setNewConditionThen] = useState("");

  const [welcomeMsg, setWelcomeMsg] = useState('<div class="rounded-lg bg-gradient-to-r from-primary/20 to-primary/5 p-4 text-center"><h2 class="text-lg font-medium">أهلاً بك في السيرفر!</h2><p class="mt-2">مرحباً <span class="font-medium text-primary">@name</span> 🎉</p><p class="mt-1 text-sm text-muted-foreground">نتمنى لك إقامة ممتعة</p></div>');
  const [welcomeChannel, setWelcomeChannel] = useState("عام");
  const [showWelcomePreview, setShowWelcomePreview] = useState(false);

  function addResponder() {
    if (!newKeyword.trim() || !newReply.trim()) return;
    setAutoResponders(prev => [...prev, { keyword: newKeyword.trim(), reply: newReply.trim(), id: "ar" + Date.now() }]);
    setNewKeyword(""); setNewReply("");
  }

  const toggles: Record<string, { label: string; desc: string; key: string; icon: typeof Shield }[]> = {
    mod: [
      { label: "منع الروابط", desc: "حظر إرسال الروابط تلقائياً", key: "links", icon: Flag },
      { label: "حماية السبام", desc: "كشف ومنع الرسائل المتكررة", key: "spam", icon: Zap },
      { label: "فلتر الكلمات", desc: "حظر كلمات محددة تلقائياً", key: "words", icon: X },
      { label: "حماية الأحرف الكبيرة", desc: "منع الرسائل بأحرف كبيرة فقط", key: "caps", icon: Hash },
    ],
    welcome: [
      { label: "رسالة ترحيب", desc: "إرسال رسالة ترحيب عند انضمام عضو", key: "welcome", icon: UserPlus },
      { label: "رسالة وداع", desc: "إرسال رسالة عند مغادرة عضو", key: "goodbye", icon: UserX },
      { label: "رتبة تلقائية", desc: "إعطاء رتبة تلقائية للأعضاء الجدد", key: "autorole", icon: Users },
      { label: "التحقق", desc: "طلب تحقق قبل السماح بالدردشة", key: "verify", icon: Shield },
    ],
    ai: [
      { label: "مراقبة المحتوى", desc: "AI يكتشف المخالفات ويمنعها تلقائياً", key: "aimod", icon: Eye },
      { label: "الرد الذكي", desc: "ردود ذكية على استفسارات الأعضاء", key: "aireply", icon: MessageCircle },
      { label: "تعديل الإعدادات", desc: "AI يعدل بالإعدادات حسب الطلب", key: "aisettings", icon: Sparkles },
    ],
  };

  const toggleStates: Record<string, boolean> = {};
  Object.values(toggles).flat().forEach(t => { toggleStates[t.key] = false; });
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    welcome: true, goodbye: false, autorole: true, verify: false,
    aimod: false, aireply: false, aisettings: false,
  });

  const channels = ["عام", "سجل", "مراقبة", "ترحيب", "صوتي", "إعلانات"];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Zap className="size-6 text-primary" />
        <div>
          <h2 className="text-2xl font-medium">الأتمتة</h2>
          <p className="text-sm text-muted-foreground mt-0.5">إعداد البوتات والردود التلقائية وجدولة المهام</p>
        </div>
      </div>
      {/* Category tabs */}
      <div className="flex gap-1 overflow-x-auto pb-0.5">
        {categories.map(cat => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
            className={cn("h-8 px-2.5 rounded-lg text-[11px] font-medium flex items-center gap-1.5 transition-colors shrink-0",
              activeCategory === cat.id ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/50")}>
            <cat.icon className="size-3" /> {cat.label}
          </button>
        ))}
      </div>

      {/* Moderation / Welcome / Msg / Voice / Anti / AI / Logging */}
      {["mod", "welcome", "ai"].includes(activeCategory) && (
        <div className="rounded-lg border border-border">
          <div className="space-y-0.5 p-1.5">
            {toggles[activeCategory]?.map(t => {
              if (t.key === "words") {
                const isOn = enabled.words;
                return (
                  <div key={t.key}>
                    <div className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                      <div className="flex items-center gap-2">
                        <t.icon className="size-3.5 text-muted-foreground shrink-0" />
                        <div>
                          <span className="text-xs font-medium">{t.label}</span>
                          <p className="text-[10px] text-muted-foreground">{t.desc}</p>
                        </div>
                      </div>
                      <Toggle checked={isOn} onChange={() => setEnabled(prev => ({ ...prev, words: !prev.words }))} />
                    </div>
                    {isOn && (
                      <div className="px-3 pb-3 space-y-2">
                        <div className="flex rounded-lg border border-border overflow-hidden">
                          {[
                            { id: 1, label: "خفيف", desc: "يمنع الشتائم القوية فقط" },
                            { id: 2, label: "صارم", desc: "يمنع كل الشتائم" },
                            { id: 3, label: "مخصص", desc: "تختار التصنيفات بنفسك" },
                          ].map(lvl => (
                            <button key={lvl.id} onClick={() => setWordFilterLevel(lvl.id as 1|2|3)}
                              className={cn("flex-1 px-2 py-1.5 text-[10px] border-l last:border-l-0 transition-colors",
                                wordFilterLevel === lvl.id
                                  ? "bg-accent font-medium text-foreground"
                                  : "bg-background text-muted-foreground hover:bg-accent/30")}>
                              <div>{lvl.label}</div>
                              <div className="opacity-60">{lvl.desc}</div>
                            </button>
                          ))}
                        </div>
                        {wordFilterLevel === 3 && (
                          <div className="space-y-1.5 border-t border-border pt-2">
                            <span className="text-[10px] font-medium text-muted-foreground block">اختر التصنيفات الممنوعة:</span>
                            <div className="flex flex-wrap gap-1">
                              {[
                                { id: "insults", label: "شتائم" },
                                { id: "bullying", label: "تنمر" },
                                { id: "racism", label: "عنصرية" },
                                { id: "harassment", label: "تحرش" },
                                { id: "cursing", label: "سباب" },
                                { id: "profanity", label: "كلمات نابية" },
                              ].map(cat => {
                                const sel = forbiddenWords.includes(cat.id);
                                return (
                                  <button key={cat.id} onClick={() => setForbiddenWords(prev => sel ? prev.filter(w => w !== cat.id) : [...prev, cat.id])}
                                    className={cn("px-2 py-1 rounded-lg text-[10px] font-medium border transition-all",
                                      sel ? "bg-destructive/10 text-destructive border-destructive/20" : "bg-accent/30 text-muted-foreground border-transparent hover:bg-accent")}>
                                    {sel && <X className="size-2.5 inline mr-0.5" />}{cat.label}
                                  </button>
                                );
                              })}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <input value={newForbiddenWord} onChange={e => setNewForbiddenWord(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newForbiddenWord.trim()) { setForbiddenWords(prev => [...prev, newForbiddenWord.trim()]); setNewForbiddenWord(""); } }} placeholder="أو أضف كلمة مخصصة..."
                                className="flex-1 bg-background border border-border rounded-lg px-2 py-1 text-[10px] outline-none focus:ring-2 focus:ring-ring/30" />
                              <button onClick={() => { if (newForbiddenWord.trim()) { setForbiddenWords(prev => [...prev, newForbiddenWord.trim()]); setNewForbiddenWord(""); } }} disabled={!newForbiddenWord.trim()}
                                className="h-6 px-2 rounded-lg bg-primary text-primary-foreground text-[10px] font-medium hover:opacity-90 disabled:opacity-40"><Plus className="size-2.5" /></button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              }
              if (t.key === "welcome" && activeCategory === "welcome") {
                const isOn = enabled.welcome;
                return (
                  <div key={t.key}>
                    <div className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                      <div className="flex items-center gap-2">
                        <t.icon className="size-3.5 text-muted-foreground shrink-0" />
                        <div>
                          <span className="text-xs font-medium">{t.label}</span>
                          <p className="text-[10px] text-muted-foreground">{t.desc}</p>
                        </div>
                      </div>
                      <Toggle checked={isOn} onChange={() => setEnabled(prev => ({ ...prev, welcome: !prev.welcome }))} />
                    </div>
                    {isOn && (
                      <div className="px-3 pb-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-medium text-muted-foreground">القناة:</span>
                          <select value={welcomeChannel} onChange={e => setWelcomeChannel(e.target.value)}
                            className="bg-accent/50 border-0 rounded px-2 py-1 text-[10px] outline-none cursor-pointer">
                            {channels.map(ch => <option key={ch} value={ch}>{ch}</option>)}
                          </select>
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-medium text-muted-foreground">الرسالة (HTML + Tailwind):</span>
                            <div className="flex items-center gap-1">
                              {[
                                { label: "@name", val: "@name" },
                                { label: "@server", val: "@server" },
                                { label: "@members", val: "@members" },
                                { label: "@role", val: "@role" },
                                { label: "@verify", val: '<button class="bg-primary text-primary-foreground px-4 py-2 rounded-lg">@verify</button>' },
                              ].map(p => (
                                <button key={p.label} onClick={() => setWelcomeMsg(prev => prev + p.val)}
                                  className="h-5 px-1.5 rounded bg-accent/50 text-[8px] font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                                  {p.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <textarea value={welcomeMsg} onChange={e => setWelcomeMsg(e.target.value)} rows={5}
                            className="w-full bg-accent/20 border-0 rounded-lg px-2.5 py-1.5 text-[10px] font-mono outline-none focus:ring-2 focus:ring-ring/30 resize-none leading-5" dir="ltr" />
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setShowWelcomePreview(!showWelcomePreview)}
                            className="h-6 px-2 rounded bg-accent/50 text-[10px] font-medium text-muted-foreground hover:text-foreground transition-colors">
                            {showWelcomePreview ? "إخفاء المعاينة" : "عرض المعاينة"}
                          </button>
                        </div>
                        {showWelcomePreview && (
                          <div className="rounded-lg border border-border p-3 bg-background/50 max-w-md" dir="ltr">
                            <div dangerouslySetInnerHTML={{ __html: welcomeMsg.replace(/@name/g, "عضو جديد").replace(/@server/g, "السيرفر").replace(/@members/g, "١٬٢٥٠").replace(/@role/g, "عضو").replace(/@verify/g, "✅ تحقق") }} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <div key={t.key} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                  <div className="flex items-center gap-2">
                    <t.icon className="size-3.5 text-muted-foreground shrink-0" />
                    <div>
                      <span className="text-xs font-medium">{t.label}</span>
                      <p className="text-[10px] text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>
                  <Toggle checked={enabled[t.key] ?? false} onChange={() => setEnabled(prev => ({ ...prev, [t.key]: !prev[t.key] }))} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* AI Agent */}
      {activeCategory === "ai" && (
        <div className="rounded-lg border border-border divide-y divide-border">
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-green-500" />
              <span className="text-xs font-medium">AI Agent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <input value={aiApiKey} onChange={e => setAiApiKey(e.target.value)} type={showApiKey ? "text" : "password"} placeholder="sk-..."
                  className="w-44 bg-accent/50 border border-border rounded-lg px-2 py-1 text-[10px] font-mono outline-none focus:ring-2 focus:ring-ring/30" dir="ltr" />
                <button onClick={() => setShowApiKey(!showApiKey)} className="absolute left-0.5 top-1/2 -translate-y-1/2 size-5 rounded hover:bg-background grid place-items-center text-muted-foreground">
                  <Eye className="size-2.5" />
                </button>
              </div>
              <button onClick={() => setAiApiKey("")} className="size-6 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground"><X className="size-3" /></button>
            </div>
          </div>

          {/* System Prompt */}
          <div className="p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Bot className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">البرومت</span>
            </div>
            <textarea value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} rows={3}
              className="w-full bg-accent/20 border-0 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-ring/30 resize-none" />
          </div>

          {/* Permissions */}
          <div className="p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Shield className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">الصلاحيات</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {[
                { id: "read_messages", label: "قراءة" },
                { id: "send_messages", label: "إرسال" },
                { id: "manage_roles", label: "رتب" },
                { id: "manage_channels", label: "غرف" },
                { id: "kick_ban", label: "طرد" },
                { id: "timeout", label: "كتم" },
                { id: "delete_messages", label: "حذف" },
                { id: "pin_messages", label: "تثبيت" },
                { id: "view_logs", label: "سجلات" },
                { id: "edit_settings", label: "إعدادات" },
              ].map(p => {
                const sel = aiPermissions.includes(p.id);
                return (
                  <button key={p.id} onClick={() => setAiPermissions(prev => sel ? prev.filter(x => x !== p.id) : [...prev, p.id])}
                    className={cn("px-2 py-1 rounded text-[10px] font-medium transition-all leading-none",
                      sel ? "bg-primary/10 text-primary shadow-[inset_0_0_0_1px] shadow-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
                    {sel && <Check className="size-2.5 inline mr-0.5" />}{p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tasks & Settings inline */}
          <div className="grid grid-cols-2 divide-x divide-border">
            <div className="p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <Zap className="size-3 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground">المهام</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {[
                  { id: "moderation", label: "مراقبة" },
                  { id: "auto_reply", label: "ردود" },
                  { id: "spam_detection", label: "سبام" },
                  { id: "word_filter", label: "كلمات" },
                  { id: "welcome_msg", label: "ترحيب" },
                  { id: "voice_mod", label: "صوتي" },
                  { id: "insight", label: "تحليلات" },
                  { id: "auto_mod", label: "تلقائي" },
                ].map(t => {
                  const sel = aiTasks.includes(t.id);
                  return (
                    <button key={t.id} onClick={() => setAiTasks(prev => sel ? prev.filter(x => x !== t.id) : [...prev, t.id])}
                      className={cn("px-2 py-1 rounded text-[10px] font-medium transition-all leading-none",
                        sel ? "bg-primary/10 text-primary shadow-[inset_0_0_0_1px] shadow-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
                      {sel && <Check className="size-2.5 inline mr-0.5" />}{t.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <Settings className="size-3 text-muted-foreground" />
                <span className="text-[10px] font-medium text-muted-foreground">التحكم</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {[
                  { id: "automation", label: "أتمتة" },
                  { id: "roles", label: "رتب" },
                  { id: "channels", label: "غرف" },
                  { id: "members", label: "أعضاء" },
                  { id: "economy", label: "اقتصاد" },
                  { id: "join", label: "انضمام" },
                  { id: "insights", label: "إحصائيات" },
                ].map(s => {
                  const sel = aiSettingsAccess.includes(s.id);
                  return (
                    <button key={s.id} onClick={() => setAiSettingsAccess(prev => sel ? prev.filter(x => x !== s.id) : [...prev, s.id])}
                      className={cn("px-2 py-1 rounded text-[10px] font-medium transition-all leading-none",
                        sel ? "bg-primary/10 text-primary shadow-[inset_0_0_0_1px] shadow-primary/20" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
                      {sel && <Check className="size-2.5 inline mr-0.5" />}{s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Rules */}
          <div className="p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <FileText className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">القواعد</span>
            </div>
            <div className="space-y-1 mb-2">
              {[
                "رد بالكلام العامي",
                "لا تستخدم لغة مسيئة",
                "لا تشارك معلومات خاصة",
                "احترم خصوصية الأعضاء",
              ].map((rule, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <span className="text-[9px] font-mono text-muted-foreground leading-4">{i + 1}.</span>
                  <span className="text-[9px] leading-4">{rule}</span>
                </div>
              ))}
              {aiRules.map((rule, i) => (
                <div key={i + 4} className="flex items-start gap-1.5">
                  <span className="text-[9px] font-mono text-muted-foreground leading-4">{i + 5}.</span>
                  <span className="text-[9px] leading-4 flex-1">{rule}</span>
                  <button onClick={() => setAiRules(prev => prev.filter((_, j) => j !== i))} className="size-4 rounded hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive shrink-0">
                    <X className="size-2" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 border-t border-border pt-1.5 pb-2">
              <input value={newRule} onChange={e => setNewRule(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newRule.trim()) { setAiRules(prev => [...prev, newRule.trim()]); setNewRule(""); } }} placeholder="قاعدة جديدة..."
                className="flex-1 bg-accent/30 border-0 rounded px-1.5 py-1 text-[9px] outline-none focus:ring-2 focus:ring-ring/30" />
              <button onClick={() => { if (newRule.trim()) { setAiRules(prev => [...prev, newRule.trim()]); setNewRule(""); } }} disabled={!newRule.trim()}
                className="size-5 rounded bg-primary/10 text-primary hover:bg-primary/20 grid place-items-center disabled:opacity-30"><Plus className="size-2.5" /></button>
            </div>

            {/* Conditional rules */}
            <div className="space-y-1 mb-1.5">
              <span className="text-[9px] font-medium text-muted-foreground">قواعد شرطية (إذا...):</span>
              {aiConditions.map(c => (
                <div key={c.id} className="flex items-start gap-1.5 p-1.5 rounded bg-accent/20">
                  <div className="size-1.5 rounded-full bg-primary mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] leading-4"><span className="text-primary font-medium">إذا</span> {c.if}</div>
                    <div className="text-[9px] leading-4"><span className="text-primary font-medium">فـ</span> {c.then}</div>
                  </div>
                  <button onClick={() => setAiConditions(prev => prev.filter(x => x.id !== c.id))} className="size-4 rounded hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive shrink-0">
                    <X className="size-2" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <input value={newConditionIf} onChange={e => setNewConditionIf(e.target.value)} placeholder="الشرط..."
                className="w-24 bg-accent/30 border-0 rounded px-1.5 py-1 text-[9px] outline-none focus:ring-2 focus:ring-ring/30" />
              <span className="text-[9px] text-muted-foreground">←</span>
              <input value={newConditionThen} onChange={e => setNewConditionThen(e.target.value)} placeholder="الإجراء..."
                className="flex-1 bg-accent/30 border-0 rounded px-1.5 py-1 text-[9px] outline-none focus:ring-2 focus:ring-ring/30" />
              <button onClick={() => { if (newConditionIf.trim() && newConditionThen.trim()) { setAiConditions(prev => [...prev, { id: "c" + Date.now(), if: newConditionIf.trim(), then: newConditionThen.trim() }]); setNewConditionIf(""); setNewConditionThen(""); } }} disabled={!newConditionIf.trim() || !newConditionThen.trim()}
                className="size-5 rounded bg-primary/10 text-primary hover:bg-primary/20 grid place-items-center disabled:opacity-30"><Plus className="size-2.5" /></button>
            </div>
          </div>

          {/* Moderation words */}
          <div className="p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Eye className="size-3 text-muted-foreground" />
              <span className="text-[10px] font-medium text-muted-foreground">كلمات المراقبة</span>
            </div>
            <div className="flex flex-wrap gap-1 mb-1.5">
              {filteredWords.map((w, i) => (
                <span key={i} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-destructive/10 text-destructive text-[9px] font-medium">
                  {w}
                  <button onClick={() => setFilteredWords(prev => prev.filter((_, j) => j !== i))} className="hover:opacity-70"><X className="size-2" /></button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <input value={newFilterWord} onChange={e => setNewFilterWord(e.target.value)} placeholder="إضافة كلمة..."
                className="flex-1 bg-accent/30 border-0 rounded px-1.5 py-1 text-[9px] outline-none focus:ring-2 focus:ring-ring/30" />
              <button onClick={() => { if (newFilterWord.trim()) { setFilteredWords(prev => [...prev, newFilterWord.trim()]); setNewFilterWord(""); } }} disabled={!newFilterWord.trim()}
                className="size-5 rounded bg-primary/10 text-primary hover:bg-primary/20 grid place-items-center disabled:opacity-30"><Plus className="size-2.5" /></button>
            </div>
          </div>

          {/* Chat */}
          <div>
            <div className="p-3 space-y-2 max-h-44 overflow-y-auto min-h-[100px]">
              {aiChat.length === 0 ? (
                <p className="text-[10px] text-muted-foreground text-center py-3">اطلب من AI تعديل الإعدادات أو تنفيذ مهمة</p>
              ) : (
                aiChat.map((msg, i) => (
                  <div key={i} className={cn("flex gap-1.5", msg.role === "user" ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[75%] px-2 py-1 rounded-lg text-[10px]", msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-accent")}>
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-2 border-t border-border">
              <input value={aiChatInput} onChange={e => setAiChatInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); if (aiChatInput.trim()) { setAiChat(prev => [...prev, { role: "user", text: aiChatInput.trim() }]); setTimeout(() => setAiChat(prev => [...prev, { role: "ai", text: "تم! تم تعديل الإعدادات حسب طلبك." }]), 800); setAiChatInput(""); } } }} placeholder="اكتب طلباً..."
                className="flex-1 bg-accent/30 border-0 rounded-lg px-2 py-1 text-[10px] outline-none focus:ring-2 focus:ring-ring/30" />
              <button onClick={() => { if (aiChatInput.trim()) { setAiChat(prev => [...prev, { role: "user", text: aiChatInput.trim() }]); setTimeout(() => setAiChat(prev => [...prev, { role: "ai", text: "تم! تم تعديل الإعدادات حسب طلبك." }]), 800); setAiChatInput(""); } }} disabled={!aiChatInput.trim() || !aiApiKey.trim()}
                className="size-7 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 disabled:opacity-40">
                <Send className="size-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auto-responders */}
      {activeCategory === "auto" && (
        <div className="rounded-lg border border-border divide-y divide-border">
          <div className="p-3 space-y-1">
            {autoResponders.map(ar => (
              <div key={ar.id} className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-accent/20">
                <span className="text-[9px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">{ar.keyword}</span>
                <span className="text-[8px] text-muted-foreground">←</span>
                <span className="text-[9px] flex-1">{ar.reply}</span>
                <button onClick={() => setAutoResponders(prev => prev.filter(r => r.id !== ar.id))}
                  className="size-5 rounded hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive">
                  <X className="size-2.5" />
                </button>
              </div>
            ))}
            {autoResponders.length === 0 && (
              <p className="text-[9px] text-muted-foreground text-center py-2">لا توجد ردود تلقائية</p>
            )}
          </div>
          <div className="flex items-center gap-1.5 p-3">
            <input value={newKeyword} onChange={e => setNewKeyword(e.target.value)} placeholder="كلمة مفتاحية..."
              className="w-28 bg-accent/30 border-0 rounded px-2 py-1 text-[9px] outline-none focus:ring-2 focus:ring-ring/30" />
            <input value={newReply} onChange={e => setNewReply(e.target.value)} placeholder="الرد..."
              className="flex-1 bg-accent/30 border-0 rounded px-2 py-1 text-[9px] outline-none focus:ring-2 focus:ring-ring/30" />
            <button onClick={addResponder} disabled={!newKeyword.trim() || !newReply.trim()}
              className="size-6 rounded bg-primary/10 text-primary hover:bg-primary/20 grid place-items-center disabled:opacity-30">
              <Plus className="size-3" />
            </button>
          </div>
        </div>
      )}

      {/* Scheduled */}
      {activeCategory === "sched" && (
        <div className="rounded-lg border border-border divide-y divide-border">
          <div className="p-3 space-y-1">
            {scheduled.map(s => (
              <div key={s.id} className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-accent/20">
                <Clock className="size-3 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] font-medium">{s.name}</span>
                    <span className="text-[8px] text-muted-foreground">في #{s.channel}</span>
                  </div>
                  <p className="text-[8px] text-muted-foreground truncate">{s.cron}</p>
                </div>
                <Toggle checked={s.enabled} onChange={() => setScheduled(prev => prev.map(x => x.id === s.id ? { ...x, enabled: !x.enabled } : x))} />
                <button onClick={() => setScheduled(prev => prev.filter(x => x.id !== s.id))} className="size-5 rounded hover:bg-destructive/10 grid place-items-center text-muted-foreground hover:text-destructive">
                  <Trash2 className="size-2.5" />
                </button>
              </div>
            ))}
            {scheduled.length === 0 && (
              <p className="text-[9px] text-muted-foreground text-center py-2">لا توجد مهام مجدولة</p>
            )}
          </div>
          <button className="w-full flex items-center justify-center gap-1 px-3 py-2 text-[10px] text-muted-foreground hover:bg-accent/30 transition-colors">
            <Plus className="size-3" /> إضافة مهمة مجدولة
          </button>
        </div>
      )}
    </div>
  );
}
