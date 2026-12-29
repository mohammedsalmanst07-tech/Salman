export default function FeatureCard({ icon, badge, title, description, points }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition-colors hover:border-emerald-500/40 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
          {icon}
        </span>
        {badge && (
          <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-300">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2.5 text-sm leading-6 text-slate-300">{description}</p>

      {points && points.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-300">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5L20 7" />
              </svg>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
