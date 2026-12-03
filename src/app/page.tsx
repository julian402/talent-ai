import Link from "next/link";

const features = [
  {
    title: "Manage opportunities",
    description: "Organize job openings and keep track of candidates.",
  },
  {
    title: "Conduct interviews",
    description: "Gather candidate responses through AI-assisted interviews.",
  },
  {
    title: "Review insights",
    description: "Explore interview summaries and supporting evidence.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <span className="text-xl font-bold tracking-tight text-blue-700">Talent AI</span>
          <span className="text-sm font-medium text-slate-500">Recruitment platform</span>
        </header>

        <section className="py-24 sm:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            AI-assisted recruitment
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Bring clarity to your recruitment process.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Manage opportunities, conduct interviews, and review candidate
            insights in one place.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Open dashboard
          </Link>
        </section>

        <section aria-labelledby="features-heading" className="pb-20">
          <h2 id="features-heading" className="text-2xl font-semibold">
            A better way to stay organized
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="border-t border-slate-200 py-6 text-sm text-slate-500">
          Talent AI · AI-assisted recruitment
        </footer>
      </div>
    </main>
  );
}
