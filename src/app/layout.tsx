import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "كيفان — مجتمعات ومحادثات",
  description: "كيفان: منصة مجتمعات تجمع بين المحادثات المباشرة والمنتديات، للمصممين والمطورين والمستقلين.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
