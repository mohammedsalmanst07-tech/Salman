import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-100"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="text-base font-semibold tracking-tight">
                Scam Checker
              </span>
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Helping everyday users identify unknown callers through format
              analysis, community spam reports, fraud alerts, and user feedback.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-sm">
            <div>
              <h2 className="font-semibold text-slate-200">Platform</h2>
              <ul className="mt-3 space-y-2.5 text-slate-400">
                <li>
                  <Link href="/tool" className="transition-colors hover:text-emerald-300">
                    Checker Tool
                  </Link>
                </li>
                <li>
                  <Link href="/history" className="transition-colors hover:text-emerald-300">
                    History
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="transition-colors hover:text-emerald-300">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-semibold text-slate-200">Account</h2>
              <ul className="mt-3 space-y-2.5 text-slate-400">
                <li>
                  <Link href="/login" className="transition-colors hover:text-emerald-300">
                    Log in
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="transition-colors hover:text-emerald-300">
                    Register
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Built by{" "}
            <span className="font-medium text-slate-200">ZeroTrust Duo</span>{" "}
            &middot;{" "}
            <span className="font-medium text-emerald-400">
              AZDeploy Academy
            </span>
          </p>
          <p>
            &copy; 2026 Scam Checker. Never share OTPs or banking details in
            reports.
          </p>
        </div>
      </div>
    </footer>
  );
}
