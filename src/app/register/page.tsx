"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Camera, Check } from "lucide-react";

const steps = ["الحساب", "الملف الشخصي", "الاهتمامات"] as const;

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "أحمد المنصور", username: "ahmad", email: "", password: "", bio: "مطوّر واجهات مع شغف بالتصميم.", country: "السعودية", interests: [] as string[] });

  return (
    <div className="min-h-screen grid md:grid-cols-[1fr_400px]">
      <div className="flex flex-col p-6 md:p-10 min-w-0">
        <div className="flex items-center justify-between">
          <Link href="/"><Logo /></Link>
          <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">لديك حساب؟ سجّل دخول</Link>
        </div>
        <div className="flex-1 grid place-items-center py-10">
          <div className="w-full max-w-md space-y-6">
            <div className="flex items-center gap-2">
              {steps.map((s, i) => (
                <div key={s} className="flex-1 flex items-center gap-2">
                  <div className={"size-6 rounded-full grid place-items-center text-[11px] font-medium border " + (i < step ? "bg-primary text-primary-foreground border-primary" : i === step ? "border-primary text-foreground" : "border-border text-muted-foreground")}>
                    {i < step ? <Check className="size-3" /> : i + 1}
                  </div>
                  <span className={"text-xs " + (i === step ? "text-foreground font-medium" : "text-muted-foreground")}>{s}</span>
                  {i < steps.length - 1 && <div className="flex-1 h-px bg-border" />}
                </div>
              ))}
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{step === 0 && "أنشئ حسابك"}{step === 1 && "أخبرنا عن نفسك"}{step === 2 && "اختر اهتماماتك"}</h1>
              <p className="text-sm text-muted-foreground mt-1">{step === 0 && "خطوة سريعة — دقيقة واحدة فقط."}{step === 1 && "ستظهر هذه المعلومات في ملفك الشخصي."}{step === 2 && "سنقترح عليك مجتمعات مناسبة."}</p>
            </div>
            {step === 0 && (
              <div className="space-y-3">
                <Input label="الاسم الكامل" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                <Input label="اسم المستخدم" value={form.username} onChange={(v) => setForm({ ...form, username: v })} prefix="@" />
                <Input label="البريد الإلكتروني" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Input label="كلمة المرور" type="password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} />
              </div>
            )}
            {step === 1 && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">الصورة الشخصية</label>
                  <div className="mt-1.5 flex items-center gap-4">
                    <div className="size-16 rounded-full bg-accent grid place-items-center text-xl font-semibold">{form.name.charAt(0)}</div>
                    <button type="button" className="h-8 px-3 rounded-md border border-border text-xs inline-flex items-center gap-1.5"><Camera className="size-3.5" /> رفع صورة</button>
                  </div>
                </div>
                <label className="block">
                  <span className="text-sm font-medium">نبذة</span>
                  <textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="mt-1.5 w-full px-3 py-2 rounded-md border border-border bg-card text-sm outline-none resize-none focus:ring-2 focus:ring-ring/30" />
                </label>
                <Input label="الدولة" value={form.country} onChange={(v) => setForm({ ...form, country: v })} />
              </div>
            )}
            {step === 2 && (
              <div className="flex flex-wrap gap-2">
                {["تقنية", "تصميم", "أعمال", "تعليم", "إعلام", "فنون", "برمجة", "تسويق", "استثمار", "كتابة"].map((t) => {
                  const on = form.interests.includes(t);
                  return (
                    <button key={t} onClick={() => setForm({ ...form, interests: on ? form.interests.filter((x) => x !== t) : [...form.interests, t] })}
                      className={"h-9 px-4 rounded-full text-sm border transition-colors " + (on ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:bg-subtle")}>{t}</button>
                  );
                })}
              </div>
            )}
            <div className="flex justify-between gap-2 pt-4">
              <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="h-9 px-4 rounded-md border border-border text-sm disabled:opacity-40">السابق</button>
              {step < 2 ? (
                <button onClick={() => setStep(step + 1)} className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">التالي</button>
              ) : (
                <button onClick={() => router.push("/app")} className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">أنشئ حسابي</button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:flex bg-subtle border-r border-border p-6 flex-col">
        <div className="text-[11px] text-muted-foreground uppercase tracking-widest mb-3">معاينة الملف الشخصي</div>
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="h-20 bg-accent" />
          <div className="p-4 -mt-8">
            <div className="size-14 rounded-full bg-accent border-4 border-card grid place-items-center text-lg font-semibold">{form.name.charAt(0)}</div>
            <div className="mt-3"><div className="font-semibold text-sm">{form.name || "اسمك"}</div><div className="text-xs text-muted-foreground">@{form.username || "username"}</div></div>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed line-clamp-3">{form.bio || "نبذة عن نفسك ستظهر هنا..."}</p>
            {form.country && <div className="mt-3 text-[11px] text-muted-foreground">📍 {form.country}</div>}
            {form.interests.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1">{form.interests.slice(0, 6).map((t) => (<span key={t} className="text-[10px] bg-subtle border border-border rounded px-1.5 py-0.5">{t}</span>))}</div>
            )}
          </div>
        </div>
        <p className="mt-auto text-xs text-muted-foreground">يمكنك تعديل هذه المعلومات لاحقاً من صفحة الإعدادات.</p>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = "text", prefix }: { label: string; value: string; onChange: (v: string) => void; type?: string; prefix?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1.5 flex items-center border border-border bg-card rounded-md focus-within:ring-2 focus-within:ring-ring/30 transition-shadow">
        {prefix && <span className="pr-3 pl-2 text-sm text-muted-foreground">{prefix}</span>}
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 h-9 bg-transparent border-none outline-none text-sm px-3 min-w-0" />
      </div>
    </label>
  );
}
