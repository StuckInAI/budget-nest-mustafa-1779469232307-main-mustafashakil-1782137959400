import clsx from 'clsx';
import type { SelectHTMLAttributes, ReactNode } from 'react';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  children: ReactNode;
};

export default function Select({ label, className, children, ...rest }: SelectProps) {
  return (
    <label className="block">
      {label && <div className="text-xs font-medium text-slate-600 mb-1">{label}</div>}
      <select
        {...rest}
        className={clsx(
          'w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 bg-white',
          className
        )}
      >
        {children}
      </select>
    </label>
  );
}
