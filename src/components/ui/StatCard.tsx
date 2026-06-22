import clsx from 'clsx';
import type { ReactNode } from 'react';

type StatCardProps = {
  label: string;
  value: string;
  icon: ReactNode;
  tone?: 'emerald' | 'amber' | 'rose' | 'sky' | 'green';
  hint?: string;
};

const tones: Record<string, string> = {
  green: 'bg-green-50 text-green-700',
  emerald: 'bg-green-50 text-green-700',
  amber: 'bg-amber-50 text-amber-700',
  rose: 'bg-rose-50 text-rose-700',
  sky: 'bg-sky-50 text-sky-700',
};

export default function StatCard({ label, value, icon, tone = 'green', hint }: StatCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{value}</div>
          {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
        </div>
        <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center', tones[tone])}>{icon}</div>
      </div>
    </div>
  );
}
