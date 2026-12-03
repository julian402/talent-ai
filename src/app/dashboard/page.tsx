import Link from "next/link";

const sections = [
  { href: "/dashboard/jobs", title: "Job openings", description: "Manage your recruitment opportunities." },
  { href: "/dashboard/candidates", title: "Candidates", description: "Keep candidate profiles organized." },
  { href: "/dashboard/interviews", title: "Interviews", description: "Follow interview activity in one place." },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-12">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">Recruitment workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">Your overview of job openings, candidates, and interviews.</p>
      </header>
      <section aria-labelledby="overview-heading" className="py-10">
        <h2 id="overview-heading" className="text-xl font-semibold">Workspace overview</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {sections.map((section) => (
            <Link href={section.href} key={section.href} className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
              <h3 className="text-lg font-semibold">{section.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{section.description}</p>
              <span className="mt-6 inline-block text-sm font-semibold text-blue-700 group-hover:text-blue-800">View section →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
