import { Award, MapPin, Calendar as CalIcon, Link as LinkIcon, Pencil } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">{title}</h3>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs bg-subtle border border-border rounded-md px-2.5 py-1">
      {children}
    </span>
  );
}

export default function Profile() {
  return (
    <>
      <PageHeader title="الملف الشخصي" />
      <div className="max-w-4xl mx-auto w-full">
        <div className="h-40 bg-subtle border-b border-border" />
        <div className="px-6 -mt-12 pb-8">
          <div className="flex items-end justify-between mb-6">
            <div className="size-24 rounded-full bg-accent border-4 border-background grid place-items-center text-3xl font-semibold">
              أ
            </div>
            <button className="h-8 px-3 rounded-md border border-border text-xs font-medium inline-flex items-center gap-1.5 hover:bg-subtle">
              <Pencil className="size-3.5" />
              تعديل الملف
            </button>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">أحمد المنصور</h1>
          <p className="text-sm text-muted-foreground">@ahmad · مطوّر واجهات</p>

          <p className="mt-4 text-sm max-w-xl leading-relaxed">
            مطوّر واجهات مع 8 سنوات خبرة في بناء تطبيقات ويب معقّدة. مهتم بتصميم أنظمة قابلة للتوسّع
            وتجربة مستخدم متميزة.
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" /> الرياض، السعودية</span>
            <span className="inline-flex items-center gap-1.5"><CalIcon className="size-3.5" /> انضم في مارس 2024</span>
            <span className="inline-flex items-center gap-1.5"><LinkIcon className="size-3.5" /> ahmad.dev</span>
          </div>

          <div className="mt-8 grid grid-cols-4 gap-3">
            {[
              { l: "المتابعون", v: "1,240" },
              { l: "المجتمعات", v: "12" },
              { l: "الفعاليات", v: "24" },
              { l: "الإنجازات", v: "18" },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-border bg-card p-4 text-center">
                <div className="text-xl font-semibold tracking-tight">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-3">
            <Section title="المهارات">
              {["React", "TypeScript", "Node.js", "GraphQL", "Figma", "Tailwind CSS"].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </Section>
            <Section title="الاهتمامات">
              {["تصميم الواجهات", "الأدوات المطوّرة", "الأنظمة الموزّعة", "التصوير"].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </Section>
            <Section title="اللغات">
              {["العربية", "الإنجليزية", "الفرنسية"].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </Section>
            <Section title="الإنجازات">
              {[
                { t: "مساهم مبكر", d: "من أوائل 500 عضو" },
                { t: "منظم فعاليات", d: "أنشأ 5+ فعاليات" },
              ].map((a) => (
                <div key={a.t} className="flex gap-3 items-start">
                  <div className="size-8 rounded-md bg-accent grid place-items-center shrink-0">
                    <Award className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{a.t}</div>
                    <div className="text-xs text-muted-foreground">{a.d}</div>
                  </div>
                </div>
              ))}
            </Section>
          </div>
        </div>
      </div>
    </>
  );
}
