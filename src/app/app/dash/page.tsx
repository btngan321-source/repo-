"use client";

import { useEffect, useState } from "react";
import {
  Award, MapPin, Calendar as CalIcon, Link as LinkIcon,
  Mail, Shield, CheckCircle, XCircle, Wallet,
  Star, UserPlus, MessageSquare, TrendingUp, Zap, BookOpen, Settings,
} from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/app/page-header";
import { api, MOCK_USER, type BackendUser } from "@/lib/services/api";

type Stage = {
  id: string;
  label: string;
  done: boolean;
  icon: typeof Star;
};

const STAGES: Stage[] = [
  { id: "account", label: "إنشاء الحساب", done: true, icon: CheckCircle },
  { id: "email", label: "تأكيد البريد", done: true, icon: Shield },
  { id: "profile", label: "إكمال الملف الشخصي", done: true, icon: UserPlus },
  { id: "chat", label: "أول محادثة", done: false, icon: MessageSquare },
  { id: "community", label: "الانضمام لمجتمع", done: false, icon: TrendingUp },
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs bg-subtle border border-border rounded-md px-2.5 py-1">{children}</span>
  );
}

export default function AppDash() {
  const [user, setUser] = useState<BackendUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(MOCK_USER);
      setLoading(false);
      return;
    }
    api.auth.me()
      .then(setUser)
      .catch(() => setUser(MOCK_USER))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center flex-1 text-foreground">
        <div className="flex flex-col items-center gap-3">
          <div className="size-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span className="text-sm text-muted-foreground">جاري التحميل...</span>
        </div>
      </div>
    );
  }

  const u = user!;
  const stages = STAGES;
  const progress = Math.round((stages.filter((s) => s.done).length / stages.length) * 100);
  const doneCount = stages.filter((s) => s.done).length;

  return (
    <>
      <PageHeader title="لوحة التحكم" subtitle="نظرة شاملة على حسابك ونشاطك" />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-6 space-y-6">
          {/* ── Profile Header ── */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="h-36 bg-card" />
            <div className="px-6 -mt-14 pb-6">
              <div className="flex items-end justify-between mb-5">
                <div className="size-28 rounded-full bg-accent border-4 border-card grid place-items-center text-4xl font-bold shrink-0">
                  {u.display_name.charAt(0)}
                </div>
                <div className="flex gap-2 mb-2">
                  <Link
                    href="/app/settings"
                    className="h-8 px-3 rounded-md border border-border text-xs font-medium inline-flex items-center gap-1.5 hover:bg-subtle"
                  >
                    تعديل
                  </Link>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-bold tracking-tight">{u.display_name}</h1>
                    {u.isEmailVerified && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-success/10 text-success rounded-full px-2 py-0.5">
                        <CheckCircle className="size-3" />
                        موثق
                      </span>
                    )}
                    {u.role === "admin" && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-primary/10 text-primary rounded-full px-2 py-0.5">
                        <Shield className="size-3" />
                        أدمن
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">@{u.username}</p>
                  {u.bio && (
                    <p className="mt-3 text-sm leading-relaxed max-w-2xl">{u.bio}</p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                {u.location && (
                  <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" />{u.location}</span>
                )}
                {u.website && (
                  <span className="inline-flex items-center gap-1.5"><LinkIcon className="size-3.5" />{u.website}</span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <CalIcon className="size-3.5" />
                  عضو منذ {new Date().toLocaleDateString("ar-SA", { month: "long", year: "numeric" })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="size-3.5" />
                  الرصيد: {u.balance}
                </span>
              </div>
            </div>
          </div>

          {/* ── Two column layout ── */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Right column — main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* ── Onboarding Stages ── */}
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="size-4 text-primary" />
                    <h3 className="text-sm font-semibold">مراحل الإعداد</h3>
                  </div>
                  <span className="text-xs text-muted-foreground">{doneCount}/{stages.length} مكتمل</span>
                </div>
                <div className="h-1.5 rounded-full bg-subtle mb-4 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="space-y-2">
                  {stages.map((s) => (
                    <div
                      key={s.id}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                        s.done ? "bg-success/5" : "bg-subtle/50"
                      }`}
                    >
                      <div
                        className={`size-8 rounded-full grid place-items-center shrink-0 ${
                          s.done
                            ? "bg-success/10 text-success"
                            : "bg-accent text-muted-foreground"
                        }`}
                      >
                        <s.icon className="size-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-medium ${s.done ? "" : "text-muted-foreground"}`}>
                          {s.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {s.done ? "مكتمل ✓" : "لم يبدأ بعد"}
                        </div>
                      </div>
                      {s.done && <CheckCircle className="size-4 text-success shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Professional Bio / Opinion ── */}
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="size-4 text-primary" />
                  <h3 className="text-sm font-semibold">نبذة مهنية</h3>
                </div>
                <blockquote className="border-r-2 border-primary pr-4 text-sm leading-relaxed text-muted-foreground italic">
                  &ldquo;مطوّر واجهات مع 8 سنوات خبرة في بناء تطبيقات ويب معقّدة. أؤمن بأن التصميم الجيد
                  ليس فقط شكلاً جميلاً، بل تجربة متكاملة تجعل المستخدم يشعر بالراحة والثقة. أسعى دائماً
                  لبناء أنظمة قابلة للتوسّع تجمع بين الأداء العالي والواجهات البديهية.&rdquo;
                </blockquote>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Star className="size-3.5 text-amber-500" />
                  <span>أفضل ما قيل: &ldquo;الإتقان في التفاصيل هو ما يفرق بين الجيد والعظيم.&rdquo;</span>
                </div>
              </div>

              {/* ── Skills / Interests / Languages ── */}
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { title: "المهارات", items: u.skills ?? [] },
                  { title: "الاهتمامات", items: u.interests ?? [] },
                  { title: "اللغات", items: u.languages ?? [] },
                ].map((section) => (
                  <div key={section.title} className="rounded-xl border border-border bg-card p-5">
                    <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                      {section.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {section.items.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">الإنجازات</h3>
                  <div className="space-y-3">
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
                  </div>
                </div>
              </div>
            </div>

            {/* Left column — sidebar info */}
            <div className="space-y-6">
              {/* ── Verification & Account Status ── */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="text-sm font-semibold mb-4">حالة الحساب</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Mail className="size-3.5" />
                      البريد الإلكتروني
                    </span>
                    <span className="text-xs">{u.email}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Shield className="size-3.5" />
                      التحقق من البريد
                    </span>
                    {u.isEmailVerified ? (
                      <span className="text-xs text-success flex items-center gap-1">
                        <CheckCircle className="size-3" /> مؤكد
                      </span>
                    ) : (
                      <span className="text-xs text-destructive flex items-center gap-1">
                        <XCircle className="size-3" /> غير مؤكد
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <UserPlus className="size-3.5" />
                      الملف الشخصي
                    </span>
                    {u.isProfileCompleted ? (
                      <span className="text-xs text-success flex items-center gap-1">
                        <CheckCircle className="size-3" /> مكتمل
                      </span>
                    ) : (
                      <span className="text-xs text-amber-500 flex items-center gap-1">
                        <XCircle className="size-3" /> غير مكتمل
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Wallet className="size-3.5" />
                      الرصيد
                    </span>
                    <span className="text-xs font-medium">{u.balance}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Shield className="size-3.5" />
                      الصلاحية
                    </span>
                    <span className="text-xs">{u.role === "admin" ? "مدير" : "مستخدم"}</span>
                  </div>
                </div>
              </div>

              {/* ── Quick Stats ── */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="text-sm font-semibold mb-4">إحصائيات سريعة</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { l: "المتابعون", v: "1,240" },
                    { l: "المجتمعات", v: "12" },
                    { l: "الفعاليات", v: "24" },
                    { l: "الإنجازات", v: "18" },
                  ].map((s) => (
                    <div key={s.l} className="text-center">
                      <div className="text-lg font-bold tracking-tight">{s.v}</div>
                      <div className="text-[11px] text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Quick Actions ── */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="text-sm font-semibold mb-3">إجراءات سريعة</h3>
                <div className="space-y-1.5">
                  <Link
                    href="/app/messages"
                    className="flex items-center gap-2.5 px-3 h-9 rounded-md text-sm hover:bg-accent transition-colors"
                  >
                    <MessageSquare className="size-4 text-muted-foreground" />
                    الرسائل
                  </Link>
                  <Link
                    href="/app/friends"
                    className="flex items-center gap-2.5 px-3 h-9 rounded-md text-sm hover:bg-accent transition-colors"
                  >
                    <UserPlus className="size-4 text-muted-foreground" />
                    الأصدقاء
                  </Link>
                  <Link
                    href="/app/communities"
                    className="flex items-center gap-2.5 px-3 h-9 rounded-md text-sm hover:bg-accent transition-colors"
                  >
                    <TrendingUp className="size-4 text-muted-foreground" />
                    المجتمعات
                  </Link>
                  <Link
                    href="/app/settings"
                    className="flex items-center gap-2.5 px-3 h-9 rounded-md text-sm hover:bg-accent transition-colors"
                  >
                    <Settings className="size-4 text-muted-foreground" />
                    الإعدادات
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
