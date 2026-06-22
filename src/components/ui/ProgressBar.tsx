import clsx from 'clsx';

type ProgressBarProps = {
  value: number; // 0..100
  tone?: 'emerald' | 'amber' | 'rose';
};

export default function ProgressBar({ value, tone = 'emerald' }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  const colors: Record<string, string> = {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
  };
  return (
    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div className={clsx('h-full transition-all', colors[tone])} style={{ width: pct + '%' }} />
    </div>
  );
}
