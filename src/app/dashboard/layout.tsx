import Link from "next/link";
import type { ReactNode } from "react";
import { DashboardNavigation } from "./navigation";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <aside className="border-b border-slate-200 bg-white px-5 py-6 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-r md:border-b-0 md:px-6">
        <Link href="/" className="w-fit rounded text-xl font-bold tracking-tight text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
          Talent AI
        </Link>
        <p className="mt-1 text-sm text-slate-500">Recruitment workspace</p>
        <DashboardNavigation />
        <p className="mt-8 hidden text-xs text-slate-500 md:mt-auto md:block">AI-assisted recruitment</p>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
