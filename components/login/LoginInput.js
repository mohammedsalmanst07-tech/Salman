export default function LoginInput({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
  disabled = false,
  leftIcon,
  rightElement,
  inputRef,
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-200"
      >
        {label}
      </label>

      <div className="relative">
        {leftIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400"
          >
            {leftIcon}
          </span>
        )}

        <input
          ref={inputRef}
          id={id}
          name={name || id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={[
            "block w-full rounded-xl border bg-[#080D1B] py-3 text-sm text-white placeholder-slate-500 transition-colors outline-none",
            leftIcon ? "pl-11" : "pl-4",
            rightElement ? "pr-12" : "pr-4",
            "disabled:cursor-not-allowed disabled:opacity-60",
            error
              ? "border-rose-500/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/25"
              : "border-slate-700/90 hover:border-slate-600 focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/25",
          ].join(" ")}
        />

        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {rightElement}
          </div>
        )}
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-rose-400"
        >
          <svg
            className="h-3.5 w-3.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
