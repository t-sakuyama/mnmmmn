import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "行政書士 事件簿管理",
  description: "行政書士向けのローカル事件管理MVP",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <h1 className="text-lg font-bold">行政書士 事件簿管理アプリ（MVP）</h1>
            <nav className="flex gap-3 text-sm">
              <Link href="/" className="rounded border px-3 py-1 hover:bg-slate-100">
                一覧
              </Link>
              <Link href="/cases/new" className="rounded border px-3 py-1 hover:bg-slate-100">
                新規登録
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
