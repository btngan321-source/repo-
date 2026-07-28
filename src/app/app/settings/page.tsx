"use client";

import { useState } from "react";
import { PageHeader } from "@/components/app/page-header";
import { cn } from "@/lib/utils";
import { User, Shield, Bell, Volume2, Video, Monitor, Globe, Palette, KeyRound, Smartphone, Laptop, Headphones, Sun, Moon, Monitor as MonitorIcon, Check, ChevronLeft, ChevronRight, GripVertical, Plus, Trash2, Eye, EyeOff } from "lucide-react";

const sections = [
  { id: "account", label: "الحساب", icon: User },
  { id: "security", label: "الأمان", icon: Shield },
  { id: "privacy", label: "الخصوصية", icon: KeyRound },
  { id: "notifications", label: "الإشعارات", icon: Bell },
  { id: "audio", label: "الصوت", icon: Volume2 },
  { id: "video", label: "الفيديو", icon: Video },
  { id: "devices", label: "الأجهزة", icon: Monitor },
  { id: "language", label: "اللغة", icon: Globe },
  { id: "appearance", label: "المظهر", icon: Palette },
];

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 rounded-full transition-colors shrink-0",
        checked ? "bg-primary" : "bg-border"
      )}>
      <div className={cn(
        "absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-[left]",
        checked ? "left-[22px]" : "left-0.5"
      )} />
    </button>
  );
}

function Select({ value, options, onChange }: { value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30 cursor-pointer">
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function Slider({ value, onChange, min, max, step }: { value: number; onChange: (v: number) => void; min: number; max: number; step?: number }) {
  return (
    <input type="range" min={min} max={max} step={step ?? 1} value={value}
      onChange={e => onChange(Number(e.target.value))}
      className="w-full h-1.5 bg-border rounded-full appearance-none cursor-pointer accent-primary
        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-sm" />
  );
}

function DeviceItem({ name, type, active }: { name: string; type: string; active?: boolean }) {
  const Icon = type === "input" ? MicIcon : type === "output" ? Headphones : MonitorIcon;
  return (
    <div className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-colors", active ? "border-primary bg-primary/5" : "border-border")}>
      <Icon className="size-4 text-muted-foreground shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-sm truncate">{name}</div>
        <div className="text-[11px] text-muted-foreground">{active ? "الحالي" : "متاح"}</div>
      </div>
      {active && <Check className="size-4 text-primary shrink-0" />}
    </div>
  );
}

function MicIcon(props: any) { return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}><rect x="9" y="2" width="6" height="11" rx="3" ry="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="19" x2="12" y2="22"/></svg>; }

export default function Settings() {
  const [active, setActive] = useState("account");
  return (
    <>
      <PageHeader title="الإعدادات" />
      <div className="flex-1 flex flex-col min-h-0">
        <div className="border-b border-border bg-background px-6">
          <div className="flex gap-1 overflow-x-auto pb-0.5 pt-1">
            {sections.map((s) => (
              <button key={s.id} onClick={() => setActive(s.id)}
                className={cn("flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-medium transition-colors shrink-0",
                  active === s.id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}>
                <s.icon className="size-3.5" />
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 min-w-0 overflow-y-auto p-8">
          <div className="max-w-2xl mx-auto space-y-6">
            {active === "account" && <AccountSection />}
            {active === "security" && <SecuritySection />}
            {active === "privacy" && <PrivacySection />}
            {active === "notifications" && <NotificationsSection />}
            {active === "audio" && <AudioSection />}
            {active === "video" && <VideoSection />}
            {active === "devices" && <DevicesSection />}
            {active === "language" && <LanguageSection />}
            {active === "appearance" && <AppearanceSection />}
          </div>
        </div>
      </div>
    </>
  );
}

function AccountSection() {
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">إعدادات الحساب</h2>
        <p className="text-sm text-muted-foreground mt-1">قم بإدارة معلومات ملفك الشخصي وطريقة عرضك.</p>
      </div>
      <Field label="الصورة الشخصية">
        <div className="flex items-center gap-4">
          <div className="size-16 rounded-full bg-accent grid place-items-center text-xl font-medium">أ</div>
          <div className="flex gap-2">
            <button className="h-8 px-3 rounded-lg bg-card border border-border text-xs hover:bg-accent">تغيير</button>
            <button className="h-8 px-3 rounded-lg bg-card border border-border text-xs hover:bg-accent text-destructive">إزالة</button>
          </div>
        </div>
      </Field>
      <Field label="اسم العرض" hint="سيظهر لأصدقائك ومجتمعاتك.">
        <input defaultValue="أحمد المنصور" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
      </Field>
      <Field label="اسم المستخدم" hint="اسم مستخدم فريد.">
        <input defaultValue="ahmad" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
      </Field>
      <Field label="البريد الإلكتروني">
        <input defaultValue="ahmad@nexus.io" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
      </Field>
      <Field label="رقم الهاتف">
        <input defaultValue="+966 50 123 4567" dir="ltr" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
      </Field>
      <Field label="نبذة قصيرة">
        <textarea rows={3} defaultValue="مطوّر واجهات مستخدم | أحب التصميم والتقنية" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30 resize-none" />
      </Field>
      <Field label="تاريخ الميلاد">
        <input type="date" defaultValue="1995-06-15" className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
      </Field>
      <div className="flex justify-end gap-2 pt-4 border-t border-border">
        <button className="h-9 px-4 rounded-lg border border-border text-sm">إلغاء</button>
        <button className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">حفظ التغييرات</button>
      </div>
    </>
  );
}

function SecuritySection() {
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">الأمان</h2>
        <p className="text-sm text-muted-foreground mt-1">حماية حسابك وإدارة الجلسات النشطة.</p>
      </div>
      <div className="space-y-4 p-4 rounded-xl bg-card border border-border">
        <h3 className="text-sm font-medium">تغيير كلمة المرور</h3>
        <Field label="كلمة المرور الحالية">
          <div className="relative">
            <input type={showOld ? "text" : "password"} defaultValue="••••••••" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30 pl-9" />
            <button onClick={() => setShowOld(v => !v)} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showOld ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>
        <Field label="كلمة المرور الجديدة">
          <div className="relative">
            <input type={showNew ? "text" : "password"} placeholder="أدخل كلمة مرور جديدة" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30 pl-9" />
            <button onClick={() => setShowNew(v => !v)} className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showNew ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>
        <div className="flex gap-1.5 text-[11px] text-muted-foreground">
          <span className="px-2 py-0.5 rounded bg-background border border-border">8 أحرف</span>
          <span className="px-2 py-0.5 rounded bg-background border border-border">حرف كبير</span>
          <span className="px-2 py-0.5 rounded bg-background border border-border">رقم</span>
          <span className="px-2 py-0.5 rounded bg-background border border-border">رمز</span>
        </div>
        <button className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">تحديث كلمة المرور</button>
      </div>
      <div className="space-y-4 p-4 rounded-xl bg-card border border-border">
        <h3 className="text-sm font-medium">المصادقة الثنائية (2FA)</h3>
        <p className="text-xs text-muted-foreground">أضف طبقة حماية إضافية لحسابك.</p>
        <div className="flex items-center justify-between">
          <span className="text-sm">تطبيق المصادقة</span>
          <Toggle checked={false} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">رسائل SMS</span>
          <Toggle checked={true} onChange={() => {}} />
        </div>
      </div>
      <div className="space-y-4 p-4 rounded-xl bg-card border border-border">
        <h3 className="text-sm font-medium">الجلسات النشطة</h3>
        {[
          { device: "Windows 11 · Chrome", ip: "192.168.1.100", time: "الحالي", current: true },
          { device: "iPhone 15 · Safari", ip: "192.168.1.101", time: "منذ ساعتين", current: false },
          { device: "MacBook Pro · Firefox", ip: "10.0.0.5", time: "منذ 3 أيام", current: false },
        ].map((s, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{s.device}</span>
                {s.current && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">الحالي</span>}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{s.ip} · {s.time}</div>
            </div>
            {!s.current && <button className="text-xs text-destructive hover:underline">إنهاء</button>}
          </div>
        ))}
      </div>
    </>
  );
}

function PrivacySection() {
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">الخصوصية</h2>
        <p className="text-sm text-muted-foreground mt-1">تحكم بمن يمكنه رؤية معلوماتك والتواصل معك.</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium">الظهور</h3>
        <Field label="حالة الاتصال">
          <Select value="everyone" onChange={() => {}}
            options={[{ value: "everyone", label: "الجميع" }, { value: "friends", label: "الأصدقاء فقط" }, { value: "nobody", label: "لا أحد" }]} />
        </Field>
        <Field label="آخر ظهور">
          <Select value="friends" onChange={() => {}}
            options={[{ value: "everyone", label: "الجميع" }, { value: "friends", label: "الأصدقاء فقط" }, { value: "nobody", label: "لا أحد" }]} />
        </Field>
        <Field label="الصورة الشخصية">
          <Select value="everyone" onChange={() => {}}
            options={[{ value: "everyone", label: "الجميع" }, { value: "friends", label: "الأصدقاء فقط" }, { value: "nobody", label: "لا أحد" }]} />
        </Field>
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium">التواصل</h3>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">رسائل من الغرباء</div><div className="text-xs text-muted-foreground">السماح باستقبال رسائل من أشخاص خارج قائمة أصدقائك</div></div>
          <Toggle checked={false} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">دعوات المجموعات</div><div className="text-xs text-muted-foreground">السماح لأي شخص بإضافتك إلى المجموعات</div></div>
          <Toggle checked={true} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">ظهور رقم الهاتف</div><div className="text-xs text-muted-foreground">إظهار رقم هاتفك للأصدقاء</div></div>
          <Toggle checked={false} onChange={() => {}} />
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium">البيانات</h3>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">تتبع النشاط</div><div className="text-xs text-muted-foreground">السماح بجمع بيانات الاستخدام لتحسين الخدمة</div></div>
          <Toggle checked={true} onChange={() => {}} />
        </div>
        <button className="text-sm text-destructive hover:underline">طلب تصدير البيانات</button>
        <button className="text-sm text-destructive hover:underline block">حذف الحساب</button>
      </div>
    </>
  );
}

function NotificationsSection() {
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">الإشعارات</h2>
        <p className="text-sm text-muted-foreground mt-1">تحكم بالإشعارات التي ترسلها لك التطبيقات.</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium">عام</h3>
        {[
          { label: "إشعارات سطح المكتب", desc: "عرض الإشعارات حتى عندما يكون التطبيق مصغراً", checked: true },
          { label: "أصوات الإشعارات", desc: "تشغيل صوت عند وصول إشعار جديد", checked: true },
          { label: "عدة الإشعارات", desc: "إظهار عدد الإشعارات غير المقروءة على الأيقونة", checked: false },
        ].map((n, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <div className="flex-1"><div className="text-sm">{n.label}</div><div className="text-xs text-muted-foreground">{n.desc}</div></div>
            <Toggle checked={n.checked} onChange={() => {}} />
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium">الرسائل</h3>
        {[
          { label: "الرسائل المباشرة", checked: true },
          { label: "رسائل المجموعات", checked: true },
          { label: "ذكر اسمي (@user)", checked: true },
          { label: "الرد على رسائلي", checked: false },
        ].map((n, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-sm">{n.label}</span>
            <Toggle checked={n.checked} onChange={() => {}} />
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium">المكالمات</h3>
        {[
          { label: "المكالمات الواردة", checked: true },
          { label: "المكالمات الفائتة", checked: true },
          { label: "مشاركة الشاشة", checked: false },
        ].map((n, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-sm">{n.label}</span>
            <Toggle checked={n.checked} onChange={() => {}} />
          </div>
        ))}
      </div>
    </>
  );
}

function AudioSection() {
  const [vol, setVol] = useState(75);
  const [micVol, setMicVol] = useState(85);
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">الصوت</h2>
        <p className="text-sm text-muted-foreground mt-1">إعدادات الصوت والميكروفون للمكالمات.</p>
      </div>
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium">مستوى الصوت العام</span><span className="text-sm text-muted-foreground">{vol}%</span></div>
          <Slider value={vol} onChange={setVol} min={0} max={100} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium">مستوى الميكروفون</span><span className="text-sm text-muted-foreground">{micVol}%</span></div>
          <Slider value={micVol} onChange={setMicVol} min={0} max={100} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">إلغاء الضوضاء</div><div className="text-xs text-muted-foreground">تقليل الضوضاء المحيطة تلقائياً</div></div>
          <Toggle checked={true} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">تضخيم الصوت</div><div className="text-xs text-muted-foreground">رفع مستوى الأصوات الهادئة</div></div>
          <Toggle checked={false} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">كتم الصوت عند بدء المكالمة</div><div className="text-xs text-muted-foreground">بدء المكالمات والميكروفون مكتوم</div></div>
          <Toggle checked={false} onChange={() => {}} />
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-medium">اختبار الميكروفون</h3>
          <button className="h-8 px-3 rounded-lg bg-card border border-border text-xs hover:bg-accent">بدء التسجيل</button>
        </div>
      </div>
    </>
  );
}

function VideoSection() {
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">الفيديو</h2>
        <p className="text-sm text-muted-foreground mt-1">إعدادات الكاميرا وجودة الفيديو للمكالمات.</p>
      </div>
      <div className="space-y-4">
        <div className="aspect-video rounded-xl bg-card border border-border flex items-center justify-center">
          <Video className="size-8 text-muted-foreground" />
        </div>
        <Field label="الكاميرا">
          <Select value="default" onChange={() => {}}
            options={[{ value: "default", label: "كاميرا الكمبيوتر الافتراضية" }, { value: "external", label: "كاميرا USB خارجية" }, { value: "iphone", label: "كاميرا iPhone" }]} />
        </Field>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">إظهار معاينة الفيديو</div><div className="text-xs text-muted-foreground">عرض نافذة معاينة صغيرة أثناء المكالمة</div></div>
          <Toggle checked={true} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">تشغيل الكاميرا تلقائياً</div><div className="text-xs text-muted-foreground">تشغيل الكاميرا عند بدء مكالمة فيديو</div></div>
          <Toggle checked={true} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm">خلفية افتراضية</div><div className="text-xs text-muted-foreground">تطبيق خلفية ضبابية أو افتراضية</div></div>
          <Toggle checked={false} onChange={() => {}} />
        </div>
        <Field label="جودة الفيديو">
          <Select value="hd" onChange={() => {}}
            options={[{ value: "sd", label: "قياسي (480p)" }, { value: "hd", label: "عالٍ (720p)" }, { value: "fhd", label: "عالي جداً (1080p)" }]} />
        </Field>
      </div>
    </>
  );
}

function DevicesSection() {
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">الأجهزة</h2>
        <p className="text-sm text-muted-foreground mt-1">إدارة الأجهزة المتصلة وإعدادات الصوت والفيديو.</p>
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-3">أجهزة الإدخال (الميكروفون)</h3>
          <div className="space-y-2">
            <DeviceItem name="ميكروفون الكمبيوتر (Realtek)" type="input" active />
            <DeviceItem name="سماعة USB (HyperX)" type="input" />
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium mb-3">أجهزة الإخراج (الصوت)</h3>
          <div className="space-y-2">
            <DeviceItem name="السماعات الداخلية (Realtek)" type="output" active />
            <DeviceItem name="سماعة USB (HyperX)" type="output" />
            <DeviceItem name="Bluetooth سماعة (AirPods)" type="output" />
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium mb-3">الكاميرات</h3>
          <div className="flex items-center justify-between p-3 rounded-lg border border-border">
            <div className="flex items-center gap-3">
              <Video className="size-4 text-muted-foreground shrink-0" />
              <div>
                <div className="text-sm">كاميرا الكمبيوتر (HD Webcam)</div>
                <div className="text-[11px] text-muted-foreground">متصل · 1920×1080</div>
              </div>
            </div>
            <Check className="size-4 text-primary shrink-0" />
          </div>
        </div>
      </div>
    </>
  );
}

function LanguageSection() {
  const [lang, setLang] = useState("ar");
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">اللغة</h2>
        <p className="text-sm text-muted-foreground mt-1">اختر اللغة المفضلة للواجهة.</p>
      </div>
      <Field label="لغة الواجهة">
        <div className="space-y-2">
          {[
            { value: "ar", label: "العربية", dir: "rtl", native: "العربية" },
            { value: "en", label: "English", dir: "ltr", native: "English" },
            { value: "fr", label: "Français", dir: "ltr", native: "Français" },
            { value: "tr", label: "Türkçe", dir: "ltr", native: "Türkçe" },
            { value: "ur", label: "اردو", dir: "rtl", native: "اردو" },
          ].map(l => (
            <button key={l.value} onClick={() => setLang(l.value)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg border text-sm transition-colors",
                lang === l.value ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"
              )}>
              <span>{l.native}</span>
              {lang === l.value && <Check className="size-4 text-primary" />}
            </button>
          ))}
        </div>
      </Field>
      <Field label="المنطقة الزمنية">
        <Select value="riyadh" onChange={() => {}}
          options={[{ value: "riyadh", label: "(UTC+3) الرياض" }, { value: "cairo", label: "(UTC+2) القاهرة" }, { value: "dubai", label: "(UTC+4) دبي" }, { value: "london", label: "(UTC+0) لندن" }]} />
      </Field>
      <Field label="صيغة الوقت">
        <Select value="24" onChange={() => {}}
          options={[{ value: "24", label: "24 ساعة" }, { value: "12", label: "12 ساعة (صباح/مساء)" }]} />
      </Field>
      <Field label="صيغة التاريخ">
        <Select value="islamic" onChange={() => {}}
          options={[{ value: "islamic", label: "هـ (مثال: ١٤٤٧)" }, { value: "gregorian", label: "م (مثال: 2026)" }, { value: "both", label: "كلاهما" }]} />
      </Field>
    </>
  );
}

function AppearanceSection() {
  const [theme, setTheme] = useState("light");
  const [color, setColor] = useState("blue");
  const colors = [
    { id: "blue", class: "bg-blue-500" },
    { id: "purple", class: "bg-purple-500" },
    { id: "green", class: "bg-green-500" },
    { id: "orange", class: "bg-orange-500" },
    { id: "red", class: "bg-red-500" },
    { id: "pink", class: "bg-pink-500" },
    { id: "teal", class: "bg-teal-500" },
    { id: "indigo", class: "bg-indigo-500" },
  ];
  return (
    <>
      <div>
        <h2 className="text-lg font-medium">المظهر</h2>
        <p className="text-sm text-muted-foreground mt-1">تخصيص مظهر التطبيق حسب رغبتك.</p>
      </div>
      <Field label="السمة">
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: "light", label: "فاتح", icon: Sun },
            { id: "dark", label: "داكن", icon: Moon },
            { id: "system", label: "النظام", icon: MonitorIcon },
          ].map(t => (
            <button key={t.id} onClick={() => setTheme(t.id)}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl border text-sm transition-colors",
                theme === t.id ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"
              )}>
              <t.icon className={cn("size-5", theme === t.id ? "text-primary" : "text-muted-foreground")} />
              {t.label}
            </button>
          ))}
        </div>
      </Field>
      <Field label="اللون الأساسي">
        <div className="flex gap-2.5 flex-wrap">
          {colors.map(c => (
            <button key={c.id} onClick={() => setColor(c.id)}
              className={cn("size-7 rounded-full transition-all", c.class, color === c.id ? "ring-2 ring-offset-2 ring-offset-background ring-primary scale-110" : "opacity-60 hover:opacity-100")} />
          ))}
        </div>
      </Field>
      <Field label="حجم الخط">
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">صغير</span>
          <Slider value={2} onChange={() => {}} min={1} max={5} />
          <span className="text-xs text-muted-foreground">كبير</span>
        </div>
      </Field>
      <div className="flex items-center justify-between">
        <div><div className="text-sm">تقليل الحركة</div><div className="text-xs text-muted-foreground">تقليل تأثيرات الحركة والرسوم المتحركة</div></div>
        <Toggle checked={false} onChange={() => {}} />
      </div>
      <div className="flex items-center justify-between">
        <div><div className="text-sm">تباين عالي</div><div className="text-xs text-muted-foreground">زيادة تباين الألوان للنصوص والعناصر</div></div>
        <Toggle checked={false} onChange={() => {}} />
      </div>
      <div className="flex items-center justify-between">
        <div><div className="text-sm">إظهار أسماء أيقونات الصف</div><div className="text-xs text-muted-foreground">عرض تسميات نصية أسفل أيقونات الشريط الجانبي</div></div>
        <Toggle checked={true} onChange={() => {}} />
      </div>
    </>
  );
}
