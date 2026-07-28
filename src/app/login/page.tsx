import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export default function Login() {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="flex flex-col p-8 md:p-12">
        <Link href="/"><Logo /></Link>
        <div className="flex-1 grid place-items-center">
          <div className="w-full max-w-sm space-y-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">مرحباً بعودتك</h1>
              <p className="text-sm text-muted-foreground mt-1">سجّل دخولك للمتابعة إلى كيفان.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="h-9 rounded-md border border-border text-sm hover:bg-subtle">Google</button>
              <button className="h-9 rounded-md border border-border text-sm hover:bg-subtle">Apple</button>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex-1 h-px bg-border" /> أو <div className="flex-1 h-px bg-border" />
            </div>
            <form className="space-y-3">
              <label className="block">
                <span className="text-sm font-medium">البريد الإلكتروني</span>
                <input type="email" className="mt-1.5 w-full h-9 px-3 rounded-md border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-ring/30" />
              </label>
              <label className="block">
                <span className="flex items-center justify-between">
                  <span className="text-sm font-medium">كلمة المرور</span>
                  <a href="#" className="text-xs text-muted-foreground hover:text-foreground">نسيتها؟</a>
                </span>
                <input type="password" className="mt-1.5 w-full h-9 px-3 rounded-md border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-ring/30" />
              </label>
              <Link href="/app" className="mt-2 w-full h-9 rounded-md bg-primary text-primary-foreground text-sm font-medium grid place-items-center hover:opacity-90 transition-opacity">تسجيل الدخول</Link>
            </form>
            <p className="text-sm text-muted-foreground text-center">ليس لديك حساب؟ <Link href="/register" className="font-medium text-foreground hover:underline">أنشئ حساباً</Link></p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 كيفان</p>
      </div>
      <div className="hidden md:block bg-subtle border-r border-border relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-md space-y-6 text-center">
            <div className="text-xs text-muted-foreground uppercase tracking-widest">كيفان</div>
            <blockquote className="text-2xl font-semibold tracking-tight leading-snug text-balance">"منصة أخيراً تفهم كيف يعمل المجتمع المهني — بلا تشتيت، بلا فوضى."</blockquote>
            <div className="text-sm text-muted-foreground">— ليلى سليم، مصممة UX</div>
          </div>
        </div>
      </div>
    </div>
  );
}
