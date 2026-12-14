import type { ButtonHTMLAttributes } from "react";

const VARIANTS = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  accent: "bg-unaluka-yellow text-ink-900 hover:brightness-95",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold transition disabled:cursor-wait disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
