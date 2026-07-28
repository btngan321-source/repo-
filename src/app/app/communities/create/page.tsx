"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Crown, Image, Coins, Users, Globe, Tag, FileText, Zap, Sparkles, ChevronDown, MessageSquare, Video, Mic, Shield, BarChart3, Gift, Rocket, HeartHandshake, Infinity, Smartphone, Bot, Music, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    id: "free", name: "مجاني", price: 0, coinCost: 0,
    members: "ما يصل إلى 50",
    color: "text-gray-600", border: "border-gray-200", bg: "bg-gray-50",
    badge: null,
    features: [
      { text: "قنوات نصية غير محدودة", ok: true },
      { text: "رومات صوتية", ok: false },
      { text: "مكالمات فيديو", ok: false },
      { text: "مشاركة شاشة", ok: false },
      { text: "رفع ملفات 10MB", ok: true },
      { text: "تحليلات أساسية", ok: false },
      { text: "بوتات إدارة", ok: false },
      { text: "خلفيات مخصصة", ok: false },
      { text: "دعم فني", ok: false },
    ],
  },
  {
    id: "basic", name: "أساسي", price: 4.99, coinCost: 50,
    members: "ما يصل إلى 200",
    color: "text-blue-600", border: "border-blue-200", bg: "bg-blue-50",
    badge: null,
    features: [
      { text: "قنوات نصية غير محدودة", ok: true },
      { text: "رومات صوتية", ok: true },
      { text: "مكالمات فيديو", ok: false },
      { text: "مشاركة شاشة", ok: false },
      { text: "رفع ملفات 50MB", ok: true },
      { text: "تحليلات أساسية", ok: true },
      { text: "بوتات إدارة", ok: false },
      { text: "خلفيات مخصصة", ok: false },
      { text: "دعم فني", ok: false },
    ],
  },
  {
    id: "pro", name: "احترافي", price: 14.99, coinCost: 150,
    members: "غير محدود",
    color: "text-purple-600", border: "border-purple-200", bg: "bg-purple-50",
    badge: "الأكثر اختياراً",
    features: [
      { text: "قنوات نصية غير محدودة", ok: true },
      { text: "رومات صوتية", ok: true },
      { text: "مكالمات فيديو", ok: true },
      { text: "مشاركة شاشة", ok: true },
      { text: "رفع ملفات 500MB", ok: true },
      { text: "تحليلات متقدمة", ok: true },
      { text: "بوتات إدارة", ok: true },
      { text: "خلفيات مخصصة", ok: true },
      { text: "دعم ذو أولوية", ok: true },
    ],
  },
  {
    id: "enterprise", name: "مؤسسات", price: 49.99, coinCost: 500,
    members: "غير محدود",
    color: "text-amber-600", border: "border-amber-200", bg: "bg-amber-50",
    badge: "لمؤسستك",
    features: [
      { text: "كل مميزات الاحترافي", ok: true },
      { text: "SSO دخول موحد", ok: true },
      { text: "تكامل API مخصص", ok: true },
      { text: "سيرفر خاص", ok: true },
      { text: "مدير نجاح مخصص", ok: true },
      { text: "تخصيص كامل للواجهة", ok: true },
      { text: "SLA مضمون 99.9%", ok: true },
      { text: "دعم على مدار الساعة", ok: true },
      { text: "عقد مخصص حسب احتياجك", ok: true },
    ],
  },
];

const benefits = [
  { icon: Users, title: "مجتمعك الخاص", desc: "مساحة آمنة لأعضائك بعيداً عن وسائل التواصل التقليدية. أنت من تتحكم بالقوانين والإدارة." },
  { icon: MessageSquare, title: "قنوات غير محدودة", desc: "نظّم محادثاتك بقنوات نصية وصوتية حسب اهتمامات كل مجموعة داخل مجتمعك." },
  { icon: Mic, title: "رومات صوتية مباشرة", desc: "نقاشات حية مع أعضاء مجتمعك بجودة عالية بدون تأخير. مثالي للمناسبات واللقاءات." },
  { icon: Video, title: "مكالمات فيديو جماعية", desc: "اجتماعات فيديو حتى 50 مشاركاً مع مشاركة شاشة وتسجيل الجلسات." },
  { icon: Shield, title: "أمان وخصوصية", desc: "إدارة صلاحيات متقدمة، أدوار مخصصة، و تشفير كامل للبيانات." },
  { icon: BarChart3, title: "تحليلات متقدمة", desc: "احصائيات دقيقة عن نشاط مجتمعك، تفاعل الأعضاء، وأكثر." },
  { icon: Bot, title: "بوتات ذكية", desc: "أتمتة الإدارة، ترحيب تلقائي، ردود ذكية، والعاب تفاعلية لأعضائك." },
  { icon: Gift, title: "مكافآت وعملات", desc: "نظام عملات داخلي (🪙) تكافئ به أعضاءك النشطين وتشجع على التفاعل." },
];

const roi = [
  { icon: Star, title: "احترافية", desc: "مجتمعك له هوية مستقلة، رابط خاص، وشكل احترافي يبني الثقة." },
  { icon: Rocket, title: "نمو سريع", desc: "أدوات الانتشار والدعوة المدمجة تساعد مجتمعك يكبر بشكل أسرع." },
  { icon: HeartHandshake, title: "ولاء الأعضاء", desc: "الاشتراكات والمكافآت تخلق شعوراً بالانتماء والاستثمار في مجتمعك." },
  { icon: Coins, title: "عائد مادي", desc: "يمكنك فرض اشتراكات متميزة وتحقيق دخل شهري من مجتمعك." },
  { icon: Smartphone, title: "تطبيق خاص", desc: "أعضاء مجتمعك يتواصلون من أي مكان عبر الجوال وسطح المكتب." },
  { icon: Infinity, title: "لا حدود", desc: "خطط مرنة تناسب أي حجم، من 50 عضو إلى آلاف، مع ترقية فورية." },
];

const categories = ["تقنية", "تصميم", "أعمال", "تعليم", "إعلام", "فنون", "ألعاب", "صحة", "رياضة", "آخر"];

export default function CreateCommunity() {
  const router = useRouter();
  const [step, setStep] = useState<"intro" | "details">("intro");
  const [selected, setSelected] = useState("pro");
  const [form, setForm] = useState({ name: "", desc: "", category: "", invite: "" });
  const [coinBalance] = useState(500);

  const plan = tiers.find(p => p.id === selected)!;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-8 space-y-12">

        {/* ── Hero ── */}
        <section className="text-center space-y-5 pt-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <Sparkles className="size-3.5" /> منصة المجتمعات
          </div>
          <h1 className="text-3xl font-bold tracking-tight">أنشئ مجتمعك الخاص</h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            مساحة رقمية خاصة بك وبأعضاء مجتمعك. قنوات نقاش، رومات صوتية، مكالمات فيديو، بوتات ذكية،
            نظام مكافآت بعملات رقمية 🪙 — كل ما تحتاجه لبناء مجتمع نابض بالحياة.
          </p>
          <button onClick={() => setStep("details")}
            className="h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            <Rocket className="size-4" /> ابدأ مجاناً
          </button>
          <div className="text-xs text-muted-foreground">لا تحتاج بطاقة ائتمان · إلغاء في أي وقت</div>
        </section>

        {/* ── المميزات ── */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-lg font-semibold">كل ما تحتاجه في مكان واحد</h2>
            <p className="text-sm text-muted-foreground mt-1">أدوات متكاملة لإدارة مجتمعك بكل احترافية.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {benefits.map((b, i) => (
              <div key={i} className="p-4 rounded-xl bg-card border border-border hover:shadow-sm transition-shadow">
                <b.icon className="size-5 text-primary mb-3" />
                <h3 className="text-sm font-semibold mb-1">{b.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ليه تدفع؟ ── */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-lg font-semibold">ليه تدفع؟ إيش هتكسب؟</h2>
            <p className="text-sm text-muted-foreground mt-1">استثمار بسيط بنتائج حقيقية لمجتمعك.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {roi.map((r, i) => (
              <div key={i} className="p-4 rounded-xl bg-card border border-border">
                <r.icon className="size-5 text-amber-500 mb-3" />
                <h3 className="text-sm font-semibold mb-1">{r.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── الخطط ── */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-lg font-semibold">اختر خطتك</h2>
            <p className="text-sm text-muted-foreground mt-1">كل الخطط تشمل 14 يوماً تجربة مجانية.</p>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border">
            <Coins className="size-4 text-primary shrink-0" />
            <span className="text-sm flex-1">رصيدك من العملات 🪙</span>
            <span className="text-sm font-semibold">{coinBalance.toLocaleString()} 🪙</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {tiers.map(t => {
              const saving = t.id === "pro" ? "وفر 50%" : null;
              return (
                <button key={t.id} onClick={() => setSelected(t.id)}
                  className={cn(
                    "relative p-5 rounded-xl border text-right transition-all flex flex-col",
                    selected === t.id ? "border-primary" : "border-border"
                  )}>
                  {t.badge && <span className="absolute -top-2.5 left-3 text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary text-primary-foreground">{t.badge}</span>}
                  {saving && <span className="absolute -top-2.5 right-3 text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-500 text-white">{saving}</span>}

                  <div className="flex items-center justify-between mb-2">
                    <Crown className={cn("size-4", t.color)} />
                    {selected === t.id && <Check className="size-4 text-primary" />}
                  </div>
                  <span className={cn("text-sm font-semibold", t.color)}>{t.name}</span>
                  <div className="text-2xl font-bold mt-2">
                    {t.price === 0 ? "مجاني" : `$${t.price}`}
                    {t.price > 0 && <span className="text-xs font-normal text-muted-foreground">/شهر</span>}
                  </div>
                  {t.coinCost > 0 && <div className="text-xs text-amber-600 mt-0.5">أو {t.coinCost.toLocaleString()} 🪙</div>}
                  <div className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <Users className="size-3" /> {t.members} عضو
                  </div>
                  <ul className="space-y-1.5 mt-3 flex-1">
                    {t.features.map((f, i) => (
                      <li key={i} className={cn("text-xs flex items-center gap-1.5", f.ok ? "text-foreground" : "text-muted-foreground/40")}>
                        <div className={cn("size-3.5 rounded-full grid place-items-center shrink-0", f.ok ? "bg-success/20 text-success" : "bg-border/30 text-muted-foreground/30")}>
                          {f.ok ? <Check className="size-2.5" /> : <div className="size-1.5 rounded-full bg-current" />}
                        </div>
                        {f.text}
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </section>

        {/* ── إنشاء المجتمع ── */}
        <section id="create" className="space-y-6 scroll-mt-20">
          <div className="text-center">
            <h2 className="text-lg font-semibold">تفاصيل مجتمعك</h2>
            <p className="text-sm text-muted-foreground mt-1">املأ المعلومات الأساسية لتنطلق.</p>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-medium flex items-center gap-1">
              <Crown className="size-3" /> {plan.name}
            </span>
            {plan.price > 0 && <span className="text-xs text-muted-foreground">${plan.price}/شهر</span>}
            <button onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
              className="text-xs text-muted-foreground hover:text-foreground mr-auto">تغيير الخطة</button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1">
              <label className="text-sm font-medium">اسم المجتمع</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="مثال: مبدعو التقنية العرب"
                className="w-full bg-card border border-border rounded-md px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-sm font-medium">الوصف</label>
              <textarea rows={2} value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
                placeholder="وصف مختصر لمجتمعك..."
                className="w-full bg-card border border-border rounded-md px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30 resize-none" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">التصنيف</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="w-full bg-card border border-border rounded-md px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30">
                <option value="">اختر تصنيفاً</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">أيقونة</label>
              <button className="w-full h-[38px] rounded-md border border-border bg-card flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Image className="size-4" /> اختيار أيقونة
              </button>
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-sm font-medium">رابط دعوة مخصص (اختياري)</label>
              <input placeholder="nexus.space/c/my-community"
                className="w-full bg-card border border-border rounded-md px-3 py-2 text-sm outline-none focus:ring-[3px] focus:ring-ring/30" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-card border border-border space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Zap className="size-4" /> ملخص الاشتراك
            </div>
            <div className="text-xs text-muted-foreground space-y-1.5">
              <div className="flex justify-between"><span>الخطة</span><span className="font-medium">{plan.name}</span></div>
              {plan.price > 0 && <div className="flex justify-between"><span>السعر</span><span className="font-medium">${plan.price}/شهر</span></div>}
              {plan.coinCost > 0 && <div className="flex justify-between"><span>بالعملات 🪙</span><span className="font-medium">{plan.coinCost.toLocaleString()} عملة/شهر</span></div>}
              <div className="flex justify-between"><span>أعضاء</span><span className="font-medium">{plan.members}</span></div>
              <div className="flex justify-between"><span>فترة تجريبية</span><span className="font-medium text-green-600">14 يوماً مجاناً</span></div>
              <div className="border-t border-border pt-1.5 flex justify-between">
                <span>الفاتورة الأولى</span>
                <span className="font-medium">بعد 14 يوماً</span>
              </div>
            </div>
            <button onClick={() => { setForm(f => f); }}
              className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
              إنشاء المجتمع الآن
            </button>
            <p className="text-[10px] text-muted-foreground text-center">بالضغط على "إنشاء المجتمع" أنت توافق على شروط الخدمة</p>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="space-y-4 pb-8">
          <div className="text-center">
            <h2 className="text-lg font-semibold">أسئلة شائعة</h2>
          </div>
          {[
            { q: "هل أستطيع تغيير خطتي لاحقاً؟", a: "نعم، يمكنك الترقية أو التخفيض في أي وقت. الترقية فورية، والتخفيض يُطبق في دورة الفوترة التالية." },
            { q: "ماذا يحدث بعد انتهاء الفترة التجريبية؟", a: "إذا لم تختر خطة مدفوعة، سيتم تحويل مجتمعك تلقائياً إلى الخطة المجانية بدون فقدان أي بيانات." },
            { q: "هل يمكنني استخدام العملات (🪙) مع الخطط المدفوعة؟", a: "نعم، العملات تكمل الخطط المدفوعة. يمكنك استخدامها لشراء إضافات مثل بوتات مخصصة أو خلفيات حصرية." },
          ].map((faq, i) => (
            <details key={i} className="group rounded-xl border border-border bg-card open:shadow-sm transition-shadow">
              <summary className="flex items-center justify-between px-4 py-3 text-sm font-medium cursor-pointer list-none">
                {faq.q}
                <ChevronDown className="size-4 text-muted-foreground group-open:rotate-180 transition-transform shrink-0" />
              </summary>
              <p className="px-4 pb-3 text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
