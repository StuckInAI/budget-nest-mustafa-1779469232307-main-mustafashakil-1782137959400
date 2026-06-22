import clsx from 'clsx';

type CardProps = {
  children: any;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div className={clsx('bg-white border border-slate-200 rounded-xl shadow-sm', className)}>
      {children}
    </div>
  );
}
