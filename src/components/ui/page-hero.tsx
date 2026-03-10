export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-14 pb-10 lg:px-10">
      <div className="max-w-3xl space-y-5">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-rust)]">{eyebrow}</p>
        <h1 className="font-serif text-5xl leading-none text-[var(--color-ink)] sm:text-6xl">{title}</h1>
        <p className="max-w-2xl text-base leading-8 text-[rgba(33,42,49,0.78)]">{description}</p>
        <div className="h-px w-28 bg-[linear-gradient(90deg,var(--color-rust),var(--color-gold),transparent)]" />
      </div>
    </section>
  );
}
