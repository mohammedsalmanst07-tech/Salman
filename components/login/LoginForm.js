"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import LoginInput from "./LoginInput";
import {
  validateEmail,
  validateForm,
  validatePassword,
} from "./loginValidation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({ email: false, password: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoNotice, setDemoNotice] = useState(null);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  function handleEmailChange(event) {
    const nextValue = event.target.value;
    setEmail(nextValue);
    setDemoNotice(null);

    if (touched.email || errors.email) {
      const nextError = validateEmail(nextValue);
      setErrors((prev) => ({ ...prev, email: nextError }));
    }
  }

  function handlePasswordChange(event) {
    const nextValue = event.target.value;
    setPassword(nextValue);
    setDemoNotice(null);

    if (touched.password || errors.password) {
      const nextError = validatePassword(nextValue);
      setErrors((prev) => ({ ...prev, password: nextError }));
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
    } else if (field === "password") {
      setErrors((prev) => ({ ...prev, password: validatePassword(password) }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setDemoNotice(null);
    setTouched({ email: true, password: true });

    const validationErrors = validateForm(email, password);
    setErrors(validationErrors);

    if (validationErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (validationErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      setDemoNotice({
        email: email.trim(),
        remembered: rememberMe,
      });
    }, 800);
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111827] shadow-2xl shadow-black/60">
      {/* Top gradient accent bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#06B6D4] via-[#2563EB] to-[#06B6D4]"
      />

      <div className="p-6 sm:p-8">
        {/* Scam Checker Logo & Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#06B6D4]/40 bg-gradient-to-br from-[#06B6D4]/20 to-[#2563EB]/20 text-[#06B6D4] shadow-lg shadow-[#06B6D4]/10">
              <svg
                className="h-6 w-6"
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
            <span className="text-lg font-bold tracking-tight text-white">
              Scam Checker
            </span>
          </div>

          <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome Back
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
            Sign in to report suspicious phone numbers, track your lookups, and
            help protect the community from scams.
          </p>

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-3 py-1 text-xs font-medium text-[#06B6D4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
            Frontend Demo Mode
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <LoginInput
            id="email"
            label="Email Address"
            type="email"
            value={email}
            onChange={handleEmailChange}
            onBlur={() => handleBlur("email")}
            placeholder="you@example.com"
            autoComplete="email"
            disabled={isSubmitting}
            error={errors.email}
            inputRef={emailRef}
            leftIcon={
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            }
          />

          <LoginInput
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={handlePasswordChange}
            onBlur={() => handleBlur("password")}
            placeholder="Enter at least 8 characters"
            autoComplete="current-password"
            disabled={isSubmitting}
            error={errors.password}
            inputRef={passwordRef}
            leftIcon={
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            }
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={isSubmitting}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {showPassword ? (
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
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <path d="m1 1 22 22" />
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                  </svg>
                ) : (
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
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            }
          />

          {/* Remember Me & Forgot Password */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <label
              htmlFor="remember-me"
              className="flex cursor-pointer items-center gap-2 text-slate-300 select-none"
            >
              <input
                id="remember-me"
                name="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => {
                  setRememberMe(event.target.checked);
                  setDemoNotice(null);
                }}
                disabled={isSubmitting}
                className="h-4 w-4 rounded border-slate-600 bg-[#080D1B] accent-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/40 focus:ring-offset-0 disabled:cursor-not-allowed"
              />
              <span>Remember me</span>
            </label>

            <Link
              href="/forgot-password"
              className="font-medium text-[#06B6D4] transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Demo Submission Message */}
          {demoNotice && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#06B6D4]/40 bg-[#06B6D4]/10 p-4 text-sm text-cyan-100"
            >
              <div className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
                <div className="space-y-1">
                  <p className="font-semibold text-white">
                    Demo Only &mdash; Not Signed In
                  </p>
                  <p className="text-xs leading-5 text-slate-200">
                    Input validation passed for{" "}
                    <span className="font-medium text-[#06B6D4]">
                      {demoNotice.email}
                    </span>
                    {demoNotice.remembered
                      ? " (Remember Me selected)"
                      : ""}
                    . Real backend authentication is not connected yet, so no
                    account login was performed.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-90"
                    fill="currentColor"
                    d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                <span>Validating...</span>
              </>
            ) : (
              <span>Login</span>
            )}
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 border-t border-slate-800 pt-5 text-center text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#06B6D4] transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
