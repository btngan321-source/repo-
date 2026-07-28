import Link from "next/link";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/logo";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <LogoStrip />
      <Features />
      <Preview />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden md:flex gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">المميزات</a>
            <a href="#preview" className="hover:text-foreground transition-colors">التطبيق</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">الأسعار</a>
            <a href="#faq" className="hover:text-foreground transition-colors">الأسئلة</a>
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground px-3 h-8 grid place-items-center rounded-lg">تسجيل الدخول</Link>
          <Link href="/register" className="text-sm bg-primary text-primary-foreground font-medium px-3.5 h-8 grid place-items-center rounded-lg hover:opacity-90 transition-opacity">ابدأ الآن</Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="px-6 pt-24 pb-20">
      <div className="max-w-3xl mx-auto text-center">
        <a href="#features" className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-subtle border border-border rounded-full px-3 py-1 hover:text-foreground transition-colors">
          <span className="size-1.5 rounded-full bg-success" /> إطلاق النسخة الجديدة من كيفان <ArrowLeft className="size-3" />
        </a>
        <h1 className="mt-6 font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance leading-[1.1]">منصة واحدة لبناء مجتمعات مهنية</h1>
        <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl mx-auto text-pretty leading-relaxed">رسائل، مكالمات، فعاليات، وإدارة كاملة للمجتمع في مساحة عمل واحدة. مصمّمة للمحترفين، بدون تشتيت.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link href="/register" className="bg-primary text-primary-foreground text-sm font-medium h-10 px-5 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition-opacity">ابدأ مجاناً</Link>
          <Link href="/app" className="text-sm font-medium h-10 px-5 rounded-lg inline-flex items-center gap-2 border border-border hover:bg-subtle transition-colors">استكشف التطبيق</Link>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">مجاني للأبد • لا حاجة لبطاقة ائتمان</p>
      </div>
      <div className="mt-20 max-w-5xl mx-auto">
        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-lg">
          <div className="h-9 border-b border-border flex items-center px-3.5 gap-1.5 bg-subtle">
            <span className="size-2.5 rounded-full bg-border" /><span className="size-2.5 rounded-full bg-border" /><span className="size-2.5 rounded-full bg-border" />
            <div className="mx-auto text-[11px] text-muted-foreground font-mono">ripple.app</div>
          </div>
          <div className="grid grid-cols-[60px_240px_1fr] h-[440px] text-foreground">
            <div className="border-l border-border bg-background flex flex-col items-center py-3 gap-2">
              <div className="size-9 rounded-lg bg-primary grid place-items-center text-primary-foreground text-xs font-medium">R</div>
              <div className="w-6 h-px bg-border my-1" />
              {["ر", "ر", "ف"].map((c, i) => (
                <div key={i} className={"size-9 rounded-lg grid place-items-center text-xs border " + (i === 0 ? "bg-background border-border" : "border-transparent text-muted-foreground")}>{c}</div>
              ))}
            </div>
            <div className="border-l border-border bg-background p-2 text-sm">
              <div className="px-2 py-1.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">القنوات</div>
              {["# العامة", "# الإعلانات", "# المشاريع", "# التصميم"].map((t, i) => (
                <div key={t} className={"px-2 py-1.5 rounded text-[13px] mb-0.5 " + (i === 0 ? "bg-accent text-foreground" : "text-muted-foreground")}>{t}</div>
              ))}
              <div className="px-2 py-1.5 mt-3 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">صوت</div>
              {["🔈 غرفة النقاش", "🔈 استوديو"].map((t) => (
                <div key={t} className="px-2 py-1.5 text-[13px] text-muted-foreground">{t}</div>
              ))}
            </div>
            <div className="flex flex-col bg-background">
              <div className="h-12 border-b border-border px-5 flex items-center justify-between">
                <div><div className="text-sm font-semibold"># العامة</div><div className="text-[11px] text-muted-foreground">2,430 عضو</div></div>
                <div className="flex gap-1">{["📞", "📹"].map((e) => (<div key={e} className="size-8 rounded-lg hover:bg-subtle grid place-items-center text-xs">{e}</div>))}</div>
              </div>
              <div className="flex-1 p-5 space-y-4 overflow-hidden">
                <MockMsg name="ياسين كمال" role="مطوّر" text="أضفت ميزة التحكم عن بُعد في مشاركة الشاشة." time="12:45" />
                <MockMsg name="ليلى سليم" role="مصمّمة" text="رائع. هل يمكن تجربتها في اجتماع اليوم؟" time="12:47" />
                <div className="border border-border rounded-lg p-3.5 max-w-md bg-card">
                  <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1.5">فعالية</div>
                  <div className="text-sm font-medium">ورشة تصميم الواجهات</div>
                  <div className="text-xs text-muted-foreground mt-0.5">تبدأ بعد ساعتين • 24 مشترك</div>
                  <div className="mt-3 flex gap-2">
                    <button className="text-xs font-medium px-3 h-7 rounded-lg bg-primary text-primary-foreground">المشاركة</button>
                    <button className="text-xs font-medium px-3 h-7 rounded-lg border border-border">تفاصيل</button>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-border">
                <div className="border border-border rounded-lg h-9 flex items-center px-3 text-xs text-muted-foreground">اكتب رسالة إلى # العامة...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MockMsg({ name, role, text, time }: { name: string; role: string; text: string; time: string }) {
  return (
    <div className="flex gap-3">
      <div className="size-8 rounded-full bg-subtle border border-border shrink-0" />
      <div className="min-w-0">
        <div className="flex items-baseline gap-2 mb-0.5">
          <span className="text-[13px] font-semibold">{name}</span>
          <span className="text-[11px] text-muted-foreground">{role}</span>
          <span className="text-[11px] text-muted-foreground">· {time}</span>
        </div>
        <div className="text-[13px] text-foreground/80 leading-relaxed">{text}</div>
      </div>
    </div>
  );
}

function LogoStrip() {
  const names = ["Acme", "Vertex", "Loop", "Circa", "Ember", "North", "Plane"];
  return (
    <section className="border-y border-border py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        <span className="text-[11px] uppercase tracking-widest text-muted-foreground">يستخدمه فرق من</span>
        {names.map((n) => (<span key={n} className="text-sm font-medium text-muted-foreground/70">{n}</span>))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { k: "01", t: "مجتمعات منظّمة", d: "قنوات نصية وصوتية، فئات، رتب، وصلاحيات دقيقة لإدارة مجتمعك دون فوضى." },
    { k: "02", t: "مكالمات بجودة عالية", d: "من محادثة ثنائية إلى مؤتمر بمئة مشارك، مع مشاركة شاشة وتحكم عن بُعد." },
    { k: "03", t: "فعاليات وتقويم", d: "أنشئ فعاليات مع تذكيرات ذكية، وتابع الحضور مباشرة من داخل المجتمع." },
    { k: "04", t: "اقتصاد داخلي", d: "لكل مجتمع عملته الخاصة، تستخدم لمكافأة الأعضاء وشراء الرتب والمميزات." },
    { k: "05", t: "خصوصية أولاً", d: "تشفير طرف-إلى-طرف، جلسات آمنة، وسجل تدقيق كامل لكل عملية." },
    { k: "06", t: "لوحة إدارة كاملة", d: "تحكم كامل بالأعضاء، طلبات الانضمام، السجلات، والإحصائيات." },
  ];
  return (
    <section id="features" className="py-24 px-6 border-b border-border">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <div className="text-xs text-muted-foreground uppercase tracking-widest mb-3">المميزات</div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">كل ما تحتاجه لإدارة مجتمع مهني</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-r border-border">
          {items.map((f) => (
            <div key={f.k} className="p-8 border-b border-l border-border">
              <div className="font-mono text-[11px] text-muted-foreground mb-4">{f.k}</div>
              <h3 className="font-semibold mb-2">{f.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Preview() {
  const rows = [
    { t: "مساحات عمل منفصلة", d: "افصل بين فرقك ومشاريعك بلا خلط." },
    { t: "بحث موحّد", d: "ابحث في الرسائل، الملفات، والفعاليات من مكان واحد." },
    { t: "تكاملات مفتوحة", d: "بوتات، وWebhooks، وواجهة API مفتوحة." },
    { t: "دعم كامل للعربية", d: "تصميم RTL أصيل، ودعم أخصائي للخطوط." },
  ];
  return (
    <section id="preview" className="py-24 px-6 border-b border-border bg-subtle/50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest mb-3">التطبيق</div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-4">بيئة عمل واحدة، بلا تشتيت</h2>
          <p className="text-muted-foreground text-pretty">توقّف عن التنقل بين خمسة تطبيقات. كيفان يجمع كل ما تحتاجه في واجهة أنيقة وسريعة، ومصممة لتختفي عن الطريق.</p>
          <ul className="mt-8 space-y-4">
            {rows.map((r) => (
              <li key={r.t} className="flex gap-3">
                <Check className="size-4 mt-0.5 shrink-0 text-foreground" />
                <div><div className="text-sm font-medium">{r.t}</div><div className="text-sm text-muted-foreground">{r.d}</div></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card overflow-hidden shadow-sm">
          <div className="p-5 border-b border-border">
            <div className="text-xs text-muted-foreground uppercase tracking-widest">مكالمة جماعية</div>
            <div className="mt-1 text-sm font-medium flex items-center gap-2"><span className="size-1.5 rounded-full bg-success" /> مباشر · 00:42:15</div>
          </div>
          <div className="p-3 grid grid-cols-3 grid-rows-2 gap-1.5 h-[280px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={"rounded-lg border relative " + (i === 0 ? "col-span-2 row-span-2 border-foreground/20 bg-subtle" : "border-border bg-subtle")}>
                <div className="absolute bottom-1.5 right-1.5 text-[10px] text-muted-foreground bg-background/80 px-1.5 py-0.5 rounded">{["أحمد", "سارة", "يوسف", "ليلى", "خالد", "+8"][i]}</div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border flex items-center justify-center gap-2">
            {["🎤", "📹", "🖥"].map((e) => (<button key={e} className="size-8 rounded-lg border border-border hover:bg-subtle text-xs">{e}</button>))}
            <button className="h-8 px-3 rounded-lg bg-destructive text-destructive-foreground text-xs font-medium">إنهاء</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    { name: "مجاني", price: "0", d: "للأفراد والمجتمعات الصغيرة.", f: ["حتى 50 عضو", "قنوات نصية وصوتية", "مكالمات حتى 10 مشاركين", "5GB تخزين"], cta: "ابدأ الآن" },
    { name: "احترافي", price: "12", d: "للفرق والمجتمعات النامية.", f: ["أعضاء غير محدود", "مكالمات حتى 100 مشارك", "مشاركة شاشة + تحكم عن بُعد", "50GB تخزين", "لوحة إحصائيات"], cta: "جرّب مجاناً", featured: true },
    { name: "المؤسسات", price: "تواصل", d: "لمجتمعات وشركات كبيرة.", f: ["كل مميزات الاحترافي", "SSO + SAML", "SLA مضمون", "تخزين غير محدود", "دعم مخصص"], cta: "تواصل معنا" },
  ];
  return (
    <section id="pricing" className="py-24 px-6 border-b border-border">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <div className="text-xs text-muted-foreground uppercase tracking-widest mb-3">الأسعار</div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">بسيط وواضح، بلا مفاجآت</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {plans.map((p) => (
            <div key={p.name} className={"rounded-xl border p-6 flex flex-col " + (p.featured ? "border-foreground bg-card shadow-md" : "border-border bg-card")}>
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold">{p.name}</h3>
                {p.featured && <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-medium">الأكثر شعبية</span>}
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                {p.price === "تواصل" ? <span className="text-3xl font-semibold tracking-tight">تواصل</span> : <><span className="text-3xl font-semibold tracking-tight">${p.price}</span><span className="text-sm text-muted-foreground">/ شهرياً</span></>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              <ul className="mt-6 space-y-2.5 text-sm flex-1">{p.f.map((x) => (<li key={x} className="flex gap-2"><Check className="size-4 mt-0.5 shrink-0 text-muted-foreground" /><span>{x}</span></li>))}</ul>
              <button className={"mt-6 h-9 rounded-lg text-sm font-medium " + (p.featured ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-border hover:bg-subtle")}>{p.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "هل كيفان مجاني حقاً؟", a: "نعم، الخطة المجانية للأبد وتغطي احتياجات معظم المجتمعات الصغيرة." },
    { q: "كيف تعمل العملة الداخلية؟", a: "كل مجتمع يمتلك عملة خاصة يمنحها لأعضائه كمكافأة، ويمكن استخدامها لشراء الرتب والشارات داخل المجتمع." },
    { q: "هل المكالمات مشفّرة؟", a: "نعم، جميع المكالمات محمية بتشفير طرف-إلى-طرف." },
    { q: "هل يوجد تطبيق موبايل؟", a: "نعم، متوفر على iOS وAndroid، وتطبيق سطح المكتب لـ macOS وWindows." },
    { q: "هل يمكن نقل بياناتي؟", a: "نعم، يمكن تصدير جميع بيانات المجتمع في أي وقت بصيغة JSON قياسية." },
  ];
  return (
    <section id="faq" className="py-24 px-6 border-b border-border">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <div className="text-xs text-muted-foreground uppercase tracking-widest mb-3">الأسئلة الشائعة</div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">سؤال آخر؟</h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {items.map((it, i) => (
            <details key={it.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer text-sm font-medium [&::-webkit-details-marker]:hidden">
                {it.q}
                <ChevronDown className="size-4 text-muted-foreground shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 px-6 border-b border-border">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">جاهز للبدء؟</h2>
        <p className="mt-3 text-muted-foreground">أنشئ حسابك في أقل من دقيقة، وابدأ ببناء مجتمعك.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/register" className="bg-primary text-primary-foreground text-sm font-medium h-10 px-5 rounded-lg inline-flex items-center hover:opacity-90 transition-opacity">أنشئ حساباً مجانياً</Link>
          <Link href="/app" className="text-sm font-medium h-10 px-5 rounded-lg inline-flex items-center border border-border hover:bg-subtle transition-colors">جولة في التطبيق</Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { t: "المنتج", l: ["المميزات", "الأسعار", "التطبيق", "الأمان"] },
    { t: "الشركة", l: ["عن كيفان", "المدونة", "الوظائف", "التواصل"] },
    { t: "الموارد", l: ["التوثيق", "API", "المجتمع", "الحالة"] },
    { t: "قانوني", l: ["الخصوصية", "الشروط", "الكوكيز"] },
  ];
  return (
    <footer className="py-14 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10">
        <div className="md:col-span-1"><Logo /><p className="mt-3 text-xs text-muted-foreground max-w-[16ch]">مجتمعات مهنية بلا تشتيت.</p></div>
        {cols.map((c) => (
          <div key={c.t}><h5 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4">{c.t}</h5><ul className="space-y-2.5 text-sm">{c.l.map((x) => (<li key={x}><a href="#" className="text-foreground/80 hover:text-foreground transition-colors">{x}</a></li>))}</ul></div>
        ))}
      </div>
      <div className="max-w-5xl mx-auto mt-12 pt-6 border-t border-border flex justify-between items-center flex-wrap gap-3">
        <p className="text-xs text-muted-foreground">© 2026 كيفان</p>
        <p className="text-xs text-muted-foreground font-mono">v1.0.0</p>
      </div>
    </footer>
  );
}
