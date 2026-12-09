export default function CatalogoLoading() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="h-5 w-36 animate-pulse rounded bg-surface-2" />
      <div className="mt-3 h-10 w-72 animate-pulse rounded bg-surface-2" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="aspect-[4/5] animate-pulse rounded-[var(--radius-card)] bg-surface-2"
          />
        ))}
      </div>
    </section>
  );
}
