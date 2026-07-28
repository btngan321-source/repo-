"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import {
  Settings, Globe, Lock, Shield, Check, Bell, Gavel,
  Palette, Download, Upload, Database, FileText, Ban,
  Hash, Users, MessageSquare,
  Monitor, Plus, X, Sun, Moon, Eye,
} from "lucide-react";
import { api, Toggle, Field, InnerTabs, Select, Slider } from "../shared";

export default function SettingsSection({
  community,
}: {
  community: { name: string; icon: string; members: number; onlineMembers: number; channels: { id: string }[] };
}) {
  const { id } = useParams<{ id: string }>();
  const [tab, setTab] = useState("general");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [privacy, setPrivacy] = useState<"public" | "private">("public");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [locale, setLocale] = useState("ar");
  const [region, setRegion] = useState("auto");
  const [contentRating, setContentRating] = useState<"sfw" | "nsfw">("sfw");
  const [inviteOnly, setInviteOnly] = useState(false);
  const [discoveryEnabled, setDiscoveryEnabled] = useState(true);
  const [slowMode, setSlowMode] = useState("0");

  const [planData, setPlanData] = useState({
    members: 0, channels: 0, storage: "0 GB", messageHistory: "0",
    membersLimit: 100, channelsLimit: 50, storageLimit: "10 GB", messageHistoryLimit: "10k",
    plan: "Pro", trialDays: 14,
  });
  const [saving, setSaving] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const [e2eeStrict, setE2eeStrict] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [keyRotationDays, setKeyRotationDays] = useState("30");
  const [sessionTimeout, setSessionTimeout] = useState("60");
  const [rateLimit, setRateLimit] = useState("10");
  const [ipWhitelist, setIpWhitelist] = useState<string[]>([]);
  const [newIp, setNewIp] = useState("");
  const [blockedDomains, setBlockedDomains] = useState<string[]>([]);
  const [newDomain, setNewDomain] = useState("");

  const [theme, setTheme] = useState<"light" | "dark" | "auto">("auto");
  const [primaryColor, setPrimaryColor] = useState("#7C3AED");
  const [bannerBg, setBannerBg] = useState("");
  const [customCss, setCustomCss] = useState("");
  const [showMemberBadges, setShowMemberBadges] = useState(true);
  const [compactMode, setCompactMode] = useState(false);

  const [notifyOnJoin, setNotifyOnJoin] = useState(true);
  const [notifyOnLeave, setNotifyOnLeave] = useState(false);
  const [notifyOnMsg, setNotifyOnMsg] = useState<"all" | "mentions" | "off">("mentions");
  const [notifySound, setNotifySound] = useState(true);
  const [notifyDnd, setNotifyDnd] = useState(false);
  const [notifySchedule, setNotifySchedule] = useState(false);

  const [retentionDays, setRetentionDays] = useState("0");
  const [autoDeleteDms, setAutoDeleteDms] = useState(false);
  const [dataExport, setDataExport] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    api(`/api/servers/${id}`).then((data: any) => {
      setName(data.name ?? community.name);
      setDescription(data.description ?? "");
      setPrivacy(data.privacy ?? "public");
      setTags(data.tags ?? ["تقنية"]);
      setLocale(data.locale ?? "ar");
      setRegion(data.region ?? "auto");
      setContentRating(data.contentRating ?? "sfw");
      setInviteOnly(data.inviteOnly ?? false);
      setDiscoveryEnabled(data.discoveryEnabled ?? true);
      setSlowMode(String(data.slowMode ?? 0));
      setE2eeStrict(data.e2eeStrict ?? false);
      setLoginAlerts(data.loginAlerts ?? true);
      setTwoFactorEnabled(data.twoFactorEnabled ?? false);
      setKeyRotationDays(String(data.keyRotationDays ?? 30));
      setSessionTimeout(String(data.sessionTimeout ?? 60));
      setRateLimit(String(data.rateLimit ?? 10));
      setIpWhitelist(data.ipWhitelist ?? []);
      setBlockedDomains(data.blockedDomains ?? []);
      setTheme(data.theme ?? "auto");
      setPrimaryColor(data.primaryColor ?? "#7C3AED");
      setBannerBg(data.bannerBg ?? "");
      setCustomCss(data.customCss ?? "");
      setShowMemberBadges(data.showMemberBadges ?? true);
      setCompactMode(data.compactMode ?? false);
      setNotifyOnJoin(data.notifyOnJoin ?? true);
      setNotifyOnLeave(data.notifyOnLeave ?? false);
      setNotifyOnMsg(data.notifyOnMsg ?? "mentions");
      setNotifySound(data.notifySound ?? true);
      setNotifyDnd(data.notifyDnd ?? false);
      setNotifySchedule(data.notifySchedule ?? false);
      setRetentionDays(String(data.retentionDays ?? 0));
      setAutoDeleteDms(data.autoDeleteDms ?? false);
      setDataExport(data.dataExport ?? false);
      setAnalyticsEnabled(data.analyticsEnabled ?? true);
      setPlanData(prev => ({
        ...prev, members: data.members ?? community.members,
        channels: data.channels ?? community.channels.length,
        storage: data.storage ?? "0 GB", messageHistory: data.messageHistory ?? "0",
        plan: data.plan ?? "Pro", trialDays: data.trialDays ?? 14,
        membersLimit: data.membersLimit ?? 100, channelsLimit: data.channelsLimit ?? 50,
        storageLimit: data.storageLimit ?? "10 GB", messageHistoryLimit: data.messageHistoryLimit ?? "10k",
      }));
    }).catch(() => {});
  }, [id]);

  async function handleSave(endpoint: string, body: any) {
    setSaving(true);
    await api(`/api/servers/${id}`, { method: "PUT", body: JSON.stringify(body) }).catch(() => {});
    setSaving(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="size-6 text-primary" />
        <div>
          <h2 className="text-2xl font-medium">الإعدادات</h2>
          <p className="text-sm text-muted-foreground mt-0.5">إدارة إعدادات الخادم العامة والأمان والمظهر</p>
        </div>
      </div>

      <InnerTabs
        tabs={[
          { id: "general", label: "عام", icon: <Settings className="size-3.5" /> },
          { id: "security", label: "الأمان", icon: <Shield className="size-3.5" /> },
          { id: "appearance", label: "المظهر", icon: <Palette className="size-3.5" /> },
          { id: "notifications", label: "الإشعارات", icon: <Bell className="size-3.5" /> },
          { id: "backup", label: "النسخ الاحتياطي", icon: <Database className="size-3.5" /> },
          { id: "compliance", label: "الامتثال", icon: <Gavel className="size-3.5" /> },
        ]}
        active={tab}
        onChange={setTab}
      />

      {/* General */}
      {tab === "general" && (
        <div className="space-y-3">
          {/* Icon */}
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {community.icon.startsWith("http") ? (
                  <img src={community.icon} alt="" className="size-10 rounded-lg object-cover" />
                ) : (
                  <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center text-lg">{community.icon}</div>
                )}
                <div>
                  <p className="text-xs font-medium">أيقونة الخادم</p>
                  <p className="text-[10px] text-muted-foreground">PNG, JPG, GIF</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button className="h-7 px-2.5 rounded-lg bg-primary/10 text-primary text-[10px] font-medium hover:bg-primary/20">تغيير</button>
                <button className="h-7 px-2.5 rounded-lg border border-border text-[10px] text-muted-foreground hover:bg-accent">إزالة</button>
              </div>
            </div>
          </div>

          {/* Name, desc, tags */}
          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="p-3">
              <Field label="اسم الخادم">
                <input value={name} onChange={e => setName(e.target.value)}
                  className="w-full h-8 bg-card border border-border rounded-lg px-3 text-xs outline-none focus:ring-2 focus:ring-ring/30" />
              </Field>
            </div>
            <div className="p-3">
              <Field label="الوصف">
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows={2}
                  className="w-full bg-card border border-border rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-ring/30 resize-none" />
              </Field>
            </div>
            <div className="p-3">
              <Field label="العلامات">
                <div className="flex flex-wrap gap-1 mb-1">
                  {tags.map((t, i) => (
                    <span key={i} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[10px] font-medium">
                      {t}
                      <button onClick={() => setTags(prev => prev.filter((_, j) => j !== i))} className="hover:opacity-70"><X className="size-2" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <input value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newTag.trim()) { setTags(prev => [...prev, newTag.trim()]); setNewTag(""); } }} placeholder="إضافة علامة..."
                    className="flex-1 h-7 bg-card border border-border rounded-lg px-2 text-[10px] outline-none focus:ring-2 focus:ring-ring/30" />
                  <button onClick={() => { if (newTag.trim()) { setTags(prev => [...prev, newTag.trim()]); setNewTag(""); } }} disabled={!newTag.trim()}
                    className="size-7 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 disabled:opacity-40"><Plus className="size-3" /></button>
                </div>
              </Field>
            </div>
          </div>

          {/* Privacy */}
          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="p-3">
              <Field label="الخصوصية">
                <div className="flex gap-1.5">
                  <button onClick={() => setPrivacy("public")}
                    className={cn("flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-[11px] font-medium border transition-all",
                      privacy === "public" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/50")}>
                    <Globe className="size-3" /> عام
                  </button>
                  <button onClick={() => setPrivacy("private")}
                    className={cn("flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-[11px] font-medium border transition-all",
                      privacy === "private" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/50")}>
                    <Lock className="size-3" /> خاص
                  </button>
                </div>
              </Field>
            </div>
            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
              <div><p className="text-xs font-medium">الدعوات فقط</p><p className="text-[10px] text-muted-foreground">منع الانضمام بدون دعوة</p></div>
              <Toggle checked={inviteOnly} onChange={setInviteOnly} />
            </div>
            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
              <div><p className="text-xs font-medium">ظهور في الاكتشاف</p><p className="text-[10px] text-muted-foreground">إظهار الخادم في القائمة العامة</p></div>
              <Toggle checked={discoveryEnabled} onChange={setDiscoveryEnabled} />
            </div>
            <div className="p-3">
              <Field label="تصنيف المحتوى">
                <div className="flex gap-1.5">
                  <button onClick={() => setContentRating("sfw")}
                    className={cn("flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-[11px] font-medium border transition-all",
                      contentRating === "sfw" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/50")}>
                    <Eye className="size-3" /> آمن
                  </button>
                  <button onClick={() => setContentRating("nsfw")}
                    className={cn("flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-[11px] font-medium border transition-all",
                      contentRating === "nsfw" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/50")}>
                    <Ban className="size-3" /> للكبار
                  </button>
                </div>
              </Field>
            </div>
          </div>

          {/* Locale, region, slow, welcome */}
          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="p-3">
              <Field label="اللغة">
                <Select value={locale} onChange={setLocale} options={[
                  { value: "ar", label: "العربية" }, { value: "en", label: "English" },
                  { value: "fr", label: "Français" }, { value: "tr", label: "Türkçe" },
                ]} />
              </Field>
            </div>
            <div className="p-3">
              <Field label="المنطقة">
                <Select value={region} onChange={setRegion} options={[
                  { value: "auto", label: "تلقائي" }, { value: "me", label: "الشرق الأوسط" },
                  { value: "eu", label: "أوروبا" }, { value: "us", label: "أمريكا" },
                ]} />
              </Field>
            </div>
            <div className="p-3">
              <Field label="الوضع البطيء">
                <Select value={slowMode} onChange={setSlowMode} options={[
                  { value: "0", label: "إيقاف" }, { value: "5", label: "5 ثوان" },
                  { value: "10", label: "10 ثوان" }, { value: "30", label: "30 ثانية" },
                  { value: "60", label: "دقيقة" }, { value: "300", label: "5 دقائق" },
                ]} />
              </Field>
            </div>
          </div>

          {/* Plan */}
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center justify-between mb-3">
              <div><p className="text-xs font-medium">{planData.plan}</p><p className="text-[10px] text-muted-foreground">{planData.trialDays} يوم متبقي</p></div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">نشط</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: "الأعضاء", value: `${planData.members} / ${planData.membersLimit}`, icon: Users },
                { label: "القنوات", value: `${planData.channels} / ${planData.channelsLimit}`, icon: Hash },
                { label: "التخزين", value: `${planData.storage} / ${planData.storageLimit}`, icon: Database },
                { label: "سجل الرسائل", value: `${planData.messageHistory} / ${planData.messageHistoryLimit}`, icon: MessageSquare },
              ].map(s => (
                <div key={s.label} className="px-2.5 py-2 rounded-lg bg-background border border-border">
                  <div className="flex items-center gap-1 mb-0.5"><s.icon className="size-2.5 text-muted-foreground" /><span className="text-[9px] text-muted-foreground">{s.label}</span></div>
                  <p className="text-[11px] font-medium">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => handleSave("general", { name, description, privacy, tags, locale, region, contentRating, inviteOnly, discoveryEnabled, slowMode: Number(slowMode) })} disabled={saving}
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
            {saving && <div className="size-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            <Check className="size-3.5" /> حفظ التغييرات
          </button>
        </div>
      )}

      {/* Security */}
      {tab === "security" && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border divide-y divide-border">
            {[
              { id: "e2ee", label: "التشفير من طرف إلى طرف", desc: "مفعل دائماً لحماية المحادثات", value: true, onChange: undefined },
              { id: "e2eeStrict", label: "الوضع الصارم", desc: "منع إعادة توجيه الرسائل المشفرة", value: e2eeStrict, onChange: setE2eeStrict },
              { id: "loginAlerts", label: "تقارير تسجيل الدخول", desc: "إشعار عند تسجيل الدخول من جهاز جديد", value: loginAlerts, onChange: setLoginAlerts },
              { id: "twoFactor", label: "المصادقة الثنائية", desc: "طلب رمز تحقق للمشرفين عند تسجيل الدخول", value: twoFactorEnabled, onChange: setTwoFactorEnabled },
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                <div><p className="text-xs font-medium">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
                <Toggle checked={item.value} onChange={item.onChange ?? (() => {})} />
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="p-3">
              <Field label="تحديد المعدل">
                <Select value={rateLimit} onChange={setRateLimit} options={[
                  { value: "5", label: "5 رسائل/دقيقة" }, { value: "10", label: "10 رسائل/دقيقة" },
                  { value: "20", label: "20 رسالة/دقيقة" }, { value: "50", label: "50 رسالة/دقيقة" },
                ]} />
              </Field>
            </div>
            <div className="p-3">
              <Field label="تدوير المفاتيح">
                <Select value={keyRotationDays} onChange={setKeyRotationDays} options={[
                  { value: "7", label: "كل 7 أيام" }, { value: "14", label: "كل 14 يوم" },
                  { value: "30", label: "كل 30 يوم" }, { value: "90", label: "كل 90 يوم" },
                ]} />
              </Field>
            </div>
            <div className="p-3">
              <Field label="مهلة انتهاء الجلسة">
                <Select value={sessionTimeout} onChange={setSessionTimeout} options={[
                  { value: "30", label: "30 دقيقة" }, { value: "60", label: "ساعة" },
                  { value: "240", label: "4 ساعات" }, { value: "1440", label: "24 ساعة" },
                ]} />
              </Field>
            </div>
          </div>

          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="p-3">
              <Field label="النطاقات المحظورة">
                <div className="flex flex-wrap gap-1 mb-1">
                  {blockedDomains.map((d, i) => (
                    <span key={i} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-destructive/10 text-destructive text-[9px] font-medium">
                      {d}<button onClick={() => setBlockedDomains(prev => prev.filter((_, j) => j !== i))} className="hover:opacity-70"><X className="size-2" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <input value={newDomain} onChange={e => setNewDomain(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newDomain.trim()) { setBlockedDomains(prev => [...prev, newDomain.trim()]); setNewDomain(""); } }} placeholder="example.com"
                    className="flex-1 h-7 bg-card border border-border rounded-lg px-2 text-[10px] outline-none focus:ring-2 focus:ring-ring/30" />
                  <button onClick={() => { if (newDomain.trim()) { setBlockedDomains(prev => [...prev, newDomain.trim()]); setNewDomain(""); } }} disabled={!newDomain.trim()}
                    className="size-7 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 disabled:opacity-40"><Plus className="size-3" /></button>
                </div>
              </Field>
            </div>
            <div className="p-3">
              <Field label="قائمة IP البيضاء">
                <div className="flex flex-wrap gap-1 mb-1">
                  {ipWhitelist.map((ip, i) => (
                    <span key={i} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-medium">
                      {ip}<button onClick={() => setIpWhitelist(prev => prev.filter((_, j) => j !== i))} className="hover:opacity-70"><X className="size-2" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <input value={newIp} onChange={e => setNewIp(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newIp.trim()) { setIpWhitelist(prev => [...prev, newIp.trim()]); setNewIp(""); } }} placeholder="192.168.1.1"
                    className="flex-1 h-7 bg-card border border-border rounded-lg px-2 text-[10px] outline-none focus:ring-2 focus:ring-ring/30" />
                  <button onClick={() => { if (newIp.trim()) { setIpWhitelist(prev => [...prev, newIp.trim()]); setNewIp(""); } }} disabled={!newIp.trim()}
                    className="size-7 rounded-lg bg-primary text-primary-foreground grid place-items-center hover:opacity-90 disabled:opacity-40"><Plus className="size-3" /></button>
                </div>
              </Field>
            </div>
          </div>

          <button onClick={() => handleSave("security", { e2eeStrict, loginAlerts, twoFactorEnabled, keyRotationDays: Number(keyRotationDays), sessionTimeout: Number(sessionTimeout), rateLimit: Number(rateLimit), ipWhitelist, blockedDomains })} disabled={saving}
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
            {saving && <div className="size-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            <Check className="size-3.5" /> حفظ التغييرات
          </button>
        </div>
      )}

      {/* Appearance */}
      {tab === "appearance" && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="p-3">
              <Field label="السمة">
                <div className="flex gap-1.5">
                  {(["light", "dark", "auto"] as const).map(v => (
                    <button key={v} onClick={() => setTheme(v)}
                      className={cn("flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-[11px] font-medium border transition-all",
                        theme === v ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/50")}>
                      {v === "light" ? <Sun className="size-3" /> : v === "dark" ? <Moon className="size-3" /> : <Monitor className="size-3" />}
                      {v === "light" ? "فاتح" : v === "dark" ? "داكن" : "تلقائي"}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
            <div className="p-3">
              <Field label="اللون الأساسي">
                <div className="flex items-center gap-2">
                  <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)}
                    className="size-7 rounded-lg border border-border cursor-pointer" />
                  <input value={primaryColor} onChange={e => setPrimaryColor(e.target.value)}
                    className="w-24 h-7 bg-card border border-border rounded-lg px-2 text-[10px] font-mono outline-none focus:ring-2 focus:ring-ring/30" />
                </div>
              </Field>
            </div>
            <div className="p-3">
              <Field label="صورة البانر">
                <div className={cn("h-20 rounded-lg bg-accent flex items-center justify-center border-2 border-dashed border-border mb-1.5", bannerBg && "bg-cover bg-center")}
                  style={bannerBg ? { backgroundImage: `url(${bannerBg})` } : {}}>
                  {!bannerBg && <span className="text-[10px] text-muted-foreground">اسحب صورة أو اضغط للرفع</span>}
                </div>
                <div className="flex items-center gap-1">
                  <input value={bannerBg} onChange={e => setBannerBg(e.target.value)} placeholder="رابط الصورة..."
                    className="flex-1 h-7 bg-card border border-border rounded-lg px-2 text-[10px] outline-none focus:ring-2 focus:ring-ring/30" />
                  {bannerBg && <button onClick={() => setBannerBg("")} className="h-6 px-2 rounded-lg border border-border text-[10px] text-muted-foreground hover:bg-accent">إزالة</button>}
                </div>
              </Field>
            </div>
            <div className="p-3">
              <Field label="CSS مخصص">
                <textarea value={customCss} onChange={e => setCustomCss(e.target.value)} rows={3} placeholder="/* Custom CSS */"
                  className="w-full bg-card border border-border rounded-lg px-3 py-2 text-[10px] font-mono outline-none focus:ring-2 focus:ring-ring/30 resize-none" />
              </Field>
            </div>
          </div>

          <div className="rounded-lg border border-border divide-y divide-border">
            {[
              { id: "badges", label: "شارات الأعضاء", desc: "إظهار الشارات بجانب أسماء الأعضاء", value: showMemberBadges, onChange: setShowMemberBadges },
              { id: "compact", label: "الوضع المدمج", desc: "تقليل المسافات بين العناصر", value: compactMode, onChange: setCompactMode },
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                <div><p className="text-xs font-medium">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
                <Toggle checked={item.value} onChange={item.onChange} />
              </div>
            ))}
          </div>

          <button onClick={() => handleSave("appearance", { theme, primaryColor, bannerBg, customCss, showMemberBadges, compactMode })} disabled={saving}
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
            {saving && <div className="size-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            <Check className="size-3.5" /> حفظ التغييرات
          </button>
        </div>
      )}

      {/* Notifications */}
      {tab === "notifications" && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border divide-y divide-border">
            {[
              { id: "join", label: "انضمام عضو", desc: "إشعار عند انضمام عضو جديد", value: notifyOnJoin, onChange: setNotifyOnJoin },
              { id: "leave", label: "مغادرة عضو", desc: "إشعار عند مغادرة عضو", value: notifyOnLeave, onChange: setNotifyOnLeave },
              { id: "sound", label: "صوت الإشعارات", desc: "تشغيل صوت عند استلام إشعار", value: notifySound, onChange: setNotifySound },
              { id: "dnd", label: "عدم الإزعاج", desc: "كتم جميع الإشعارات مؤقتاً", value: notifyDnd, onChange: setNotifyDnd },
              { id: "sched", label: "جدولة الإشعارات", desc: "تحديد أوقات محددة للإشعارات", value: notifySchedule, onChange: setNotifySchedule },
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                <div><p className="text-xs font-medium">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
                <Toggle checked={item.value} onChange={item.onChange} />
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border p-3">
            <Field label="إشعارات الرسائل">
              <div className="flex gap-1.5">
                {(["all", "mentions", "off"] as const).map(v => (
                  <button key={v} onClick={() => setNotifyOnMsg(v)}
                    className={cn("flex-1 h-7 rounded-lg text-[11px] font-medium border transition-all",
                      notifyOnMsg === v ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/50")}>
                    {v === "all" ? "الكل" : v === "mentions" ? "الإشارات" : "إيقاف"}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <button onClick={() => handleSave("notifications", { notifyOnJoin, notifyOnLeave, notifyOnMsg, notifySound, notifyDnd, notifySchedule })} disabled={saving}
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
            {saving && <div className="size-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            <Check className="size-3.5" /> حفظ التغييرات
          </button>
        </div>
      )}

      {/* Backup */}
      {tab === "backup" && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="size-10 rounded-lg bg-primary/10 grid place-items-center"><Download className="size-4 text-primary" /></div>
              <div><p className="text-xs font-medium">تصدير الإعدادات</p><p className="text-[10px] text-muted-foreground">تنزيل نسخة احتياطية من إعدادات الخادم</p></div>
            </div>
            <div className="space-y-1.5 mb-3">
              {["الإعدادات العامة", "الرتب والصلاحيات", "القنوات", "الأتمتة", "المظهر"].map((item, i) => (
                <label key={i} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="size-3 accent-primary" />
                  <span className="text-[11px]">{item}</span>
                </label>
              ))}
            </div>
            {exportProgress > 0 && (
              <div className="space-y-1 mb-2">
                <div className="flex items-center justify-between text-[10px]"><span>جاري التصدير...</span><span>{exportProgress}%</span></div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${exportProgress}%` }} /></div>
              </div>
            )}
            <button onClick={() => { setExportProgress(0); const t = setInterval(() => setExportProgress(p => { if (p >= 100) { clearInterval(t); return 100; } return p + 10; }), 300); }}
              className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 flex items-center gap-1.5">
              <Download className="size-3.5" /> تصدير
            </button>
          </div>

          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="size-10 rounded-lg bg-primary/10 grid place-items-center"><Upload className="size-4 text-primary" /></div>
              <div><p className="text-xs font-medium">استيراد الإعدادات</p><p className="text-[10px] text-muted-foreground">استعادة نسخة احتياطية سابقة</p></div>
            </div>
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center mb-2">
              <p className="text-[11px] text-muted-foreground">اسحب ملف JSON هنا أو اضغط لاختيار ملف</p>
            </div>
            <button className="h-7 px-3 rounded-lg border border-border text-[11px] font-medium hover:bg-accent flex items-center gap-1.5">
              <Upload className="size-3.5" /> اختيار ملف
            </button>
          </div>

          <div className="rounded-lg border border-border divide-y divide-border">
            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
              <div><p className="text-xs font-medium">النسخ الاحتياطي التلقائي</p><p className="text-[10px] text-muted-foreground">إنشاء نسخة احتياطية يومياً</p></div>
              <Toggle checked={dataExport} onChange={setDataExport} />
            </div>
            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
              <div><p className="text-xs font-medium">الاحتفاظ بالنسخ القديمة</p><p className="text-[10px] text-muted-foreground">الاحتفاظ بآخر 5 نسخ</p></div>
              <span className="text-[10px] text-muted-foreground">مفعل</span>
            </div>
          </div>
        </div>
      )}

      {/* Compliance */}
      {tab === "compliance" && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border divide-y divide-border">
            {[
              { id: "analytics", label: "تحليلات الاستخدام", desc: "جمع بيانات إحصائية عن استخدام الخادم", value: analyticsEnabled, onChange: setAnalyticsEnabled },
              { id: "autoDms", label: "حذف الرسائل الخاصة", desc: "الحذف التلقائي بعد 30 يوماً", value: autoDeleteDms, onChange: setAutoDeleteDms },
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-accent/20 transition-colors">
                <div><p className="text-xs font-medium">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
                <Toggle checked={item.value} onChange={item.onChange} />
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border p-3">
            <Field label="الاحتفاظ بالرسائل">
              <Select value={retentionDays} onChange={setRetentionDays} options={[
                { value: "0", label: "غير محدود" }, { value: "30", label: "30 يوم" },
                { value: "90", label: "90 يوم" }, { value: "180", label: "6 أشهر" },
                { value: "365", label: "سنة" },
              ]} />
            </Field>
          </div>

          <div className="rounded-lg border border-border p-3">
            <div className="flex items-center gap-1.5 mb-3">
              <FileText className="size-3 text-muted-foreground" />
              <p className="text-xs font-medium">سجل التدقيق</p>
            </div>
            <div className="space-y-1">
              {[
                { action: "حذف قناة #عام", by: "أحمد", time: "منذ 5 دقائق" },
                { action: "تعديل صلاحيات المشرفين", by: "سارة", time: "منذ 23 دقيقة" },
                { action: "طرد عضو", by: "خالد", time: "منذ ساعتين" },
                { action: "تغيير إعدادات الأمان", by: "أحمد", time: "منذ 5 ساعات" },
                { action: "رفع عضو إلى مشرف", by: "فهد", time: "منذ يوم" },
                { action: "إنشاء رتبة جديدة", by: "سارة", time: "منذ يومين" },
              ].map((log, i) => (
                <div key={i} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background border border-border">
                  <div><p className="text-[10px]">{log.action}</p><p className="text-[9px] text-muted-foreground">{log.by}</p></div>
                  <span className="text-[9px] text-muted-foreground shrink-0">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => handleSave("compliance", { retentionDays: Number(retentionDays), autoDeleteDms, dataExport, analyticsEnabled })} disabled={saving}
            className="h-8 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 disabled:opacity-40 flex items-center gap-1.5">
            {saving && <div className="size-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            <Check className="size-3.5" /> حفظ التغييرات
          </button>
        </div>
      )}
    </div>
  );
}
