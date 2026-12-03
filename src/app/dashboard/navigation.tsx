"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Job openings", href: "/dashboard/jobs" },
  { label: "Candidates", href: "/dashboard/candidates" },
  { label: "Interviews", href: "/dashboard/interviews" },
];

export function DashboardNavigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard navigation" className="mt-7">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Workspace</p>
      <ul className="flex gap-1 overflow-x-auto md:flex-col">
        {navigation.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${pathname === item.href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"}`}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
