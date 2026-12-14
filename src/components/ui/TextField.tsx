import type { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function TextField({ label, ...props }: TextFieldProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-ink-700">{label}</span>
      <input
        className="min-h-11 w-full rounded-full border border-line bg-surface px-4 text-ink-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
        {...props}
      />
    </label>
  );
}
