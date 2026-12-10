import type { ButtonHTMLAttributes } from 'react';

export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`min-h-[44px] px-5 rounded-xl font-medium bg-emerald-500 text-white active:bg-emerald-600 disabled:opacity-50 transition ${className}`}
    />
  );
}