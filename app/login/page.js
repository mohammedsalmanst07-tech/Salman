import LoginForm from "@/components/login/LoginForm";

export const metadata = {
  title: "Login | Scam Checker",
  description:
    "Sign in to your Scam Checker account to report suspicious callers and review your activity.",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-x-clip bg-[#080D1B] px-4 py-12 sm:px-6 sm:py-16">
      {/* Subtle cybersecurity background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.14),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(37,99,235,0.16),_transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
      />

      <section className="relative w-full max-w-md">
        <LoginForm />

        <p className="mt-5 text-center text-xs leading-5 text-slate-400">
          Security notice: Never share your password or OTP. This is a
          frontend-only demo screen &mdash; no credentials are transmitted or
          stored.
        </p>
      </section>
    </main>
  );
}
