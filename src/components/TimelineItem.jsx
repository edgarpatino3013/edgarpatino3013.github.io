const TimelineItem = ({ item }) => {
  const { company, role, start, end, location, bullets, tech } = item;

  return (
    <div className="relative pl-10">
      {/* Dot on the vertical line */}
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-bg shadow-glow-sm"
      />

      <div className="rounded-2xl border border-border bg-surface/60 p-6 shadow-card transition-colors hover:border-accent/40">
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <h3 className="text-lg font-bold">{role}</h3>
          <span className="font-mono text-xs text-muted">
            {start} to {end ?? 'Present'}
          </span>
        </div>
        <p className="mt-0.5 font-medium text-accent">{company}</p>
        {location && <p className="text-sm text-muted">{location}</p>}

        <ul className="mt-4 space-y-2">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
              {b}
            </li>
          ))}
        </ul>

        {tech?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.map((t) => (
              <li
                key={t}
                className="rounded-md border border-border bg-surface-2/60 px-2 py-1 font-mono text-xs text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;
