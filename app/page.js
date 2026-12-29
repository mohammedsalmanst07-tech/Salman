import Link from "next/link";
import FeatureCard from "@/components/FeatureCard";
import SectionHeading from "@/components/SectionHeading";

const FEATURE_CARDS = [
  {
    badge: "Lookup",
    title: "Caller Information",
    description:
      "Search an unknown phone number to view normalized format details, country code, claimed caller identity, caller type, and first or last seen dates.",
    points: [
      "Country and number-pattern checks",
      "Community-claimed & verified names",
      "Transparent 0–100 risk score",
    ],
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    badge: "Community",
    title: "Spam Reports & User Feedback",
    description:
      "See real community verdicts across Scam, Spam, Suspicious, and Safe categories alongside descriptions of what callers claimed.",
    points: [
      "Categorized scam & spam verdicts",
      "First-hand user feedback notes",
      "Helpful vote ranking for clarity",
    ],
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </svg>
    ),
  },
  {
    badge: "Protection",
    title: "Fraud Alerts & Safety Tips",
    description:
      "Spot active fraud alerts triggered by report spikes or moderators, paired with plain-English suspicious indicators and safety recommendations.",
    points: [
      "Active warning & severity badges",
      "Auto-detected report spike alerts",
      "Clear next steps to stay safe",
    ],
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    ),
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Enter the Phone Number",
    description:
      "Open the checker tool and type or paste the unknown number along with its country code.",
  },
  {
    step: "02",
    title: "Run Indicator Checks",
    description:
      "We validate the format, scan suspicious patterns, and check matching community reports and alerts.",
  },
  {
    step: "03",
    title: "Review Caller Signals",
    description:
      "Read the risk score, caller information, spam reports, fraud alerts, and user feedback in one view.",
  },
  {
    step: "04",
    title: "Act Safely & Contribute",
    description:
      "Follow the safety tips and log in to submit your own report so other callers stay protected.",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      {/* Hero Section */}
      <section className="relative border-b border-slate-800/80 bg-slate-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.14),_transparent_55%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Unknown Phone Number Identification
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Identify unknown callers{" "}
              <span className="text-emerald-400">before you answer.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Scam Checker helps you inspect suspicious phone numbers by
              combining available caller information, community spam reports,
              fraud alerts, and user feedback into one clear risk snapshot.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/tool"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                Start
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Static Visual Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Sample Report Preview
                  </p>
                  <p className="mt-1 font-mono text-base font-semibold text-white">
                    +91 98765 00000
                  </p>
                </div>
                <span className="rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
                  High Risk
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-300">Risk Score</span>
                  <span className="font-mono text-2xl font-bold text-rose-400">
                    78
                    <span className="text-sm font-normal text-slate-400">
                      {" "}
                      / 100
                    </span>
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-amber-400 to-rose-500" />
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                  <span className="text-slate-200">Claimed Identity</span>
                  <span className="font-medium text-amber-300">
                    Multiple bank names
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                  <span className="text-slate-200">Spam Reports</span>
                  <span className="font-medium text-rose-300">
                    14 community reports
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                  <span className="text-slate-200">Fraud Alert</span>
                  <span className="font-medium text-rose-300">
                    Active OTP warning
                  </span>
                </li>
              </ul>

              <p className="mt-4 text-center text-xs text-slate-400">
                Illustrative demo data &mdash; real lookups run in the Tool
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Three Cards Section */}
      <section id="features" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Unknown Phone Number Identification"
            title="Everything you need to judge an unknown caller"
            subtitle="Search a phone number to display available caller information, spam reports, fraud alerts, and user feedback in one readable view."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURE_CARDS.map((card) => (
              <FeatureCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="border-t border-slate-800/80 bg-slate-900/35 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Four simple steps to check any caller"
            subtitle="Designed to stay fast and mobile-friendly when you get an unexpected call."
          />

          <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, index) => (
              <li
                key={item.step}
                className="relative rounded-2xl border border-slate-800 bg-slate-950/80 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-emerald-400">
                    STEP {item.step}
                  </span>
                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden text-slate-600 lg:inline"
                    >
                      &rarr;
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 px-6 py-10 text-center sm:px-10">
            <h3 className="text-2xl font-bold text-white">
              Got a suspicious call right now?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Run a quick phone number lookup to inspect available caller
              details, reports, and fraud warnings before calling back.
            </p>
            <div className="mt-6">
              <Link
                href="/tool"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                Start
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
