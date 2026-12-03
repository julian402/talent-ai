type WorkspacePageProps = {
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
};

export function WorkspacePage({ title, description, emptyTitle, emptyDescription }: WorkspacePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-12">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">Recruitment workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">{description}</p>
      </header>
      <section aria-labelledby="empty-heading" className="mt-10 rounded-2xl border border-blue-100 bg-white px-6 py-16 text-center shadow-sm">
        <div aria-hidden="true" className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl font-semibold text-blue-700">+</div>
        <h2 id="empty-heading" className="text-lg font-semibold">{emptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-md leading-7 text-slate-600">{emptyDescription}</p>
      </section>
    </div>
  );
}
