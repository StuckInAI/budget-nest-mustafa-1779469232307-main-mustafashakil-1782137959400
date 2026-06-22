import { Wallet, TrendingUp, CreditCard, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import { useFinance } from '@/context/FinanceContext';
import { formatPKR, formatDate, currentMonthKey, monthKey } from '@/lib/format';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { transactions, investments, debts } = useFinance();
  const mk = currentMonthKey();

  const monthTx = transactions.filter((t) => monthKey(t.date) === mk);
  const income = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const netWorthInv = investments.reduce((s, i) => s + i.currentValue, 0);
  const totalDebt = debts.reduce((s, d) => s + d.outstanding, 0);
  const netWorth = netWorthInv - totalDebt;

  // Category breakdown for current month
  const byCategory: Record<string, number> = {};
  monthTx.filter((t) => t.type === 'expense').forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });
  const catEntries = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const catMax = Math.max(1, ...catEntries.map(([, v]) => v));

  const recent = [...transactions].slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Overview of your finances for this month</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Monthly Income"
          value={formatPKR(income)}
          icon={<ArrowDownCircle className="w-5 h-5" />}
          tone="emerald"
          hint="This month"
        />
        <StatCard
          label="Monthly Expenses"
          value={formatPKR(expense)}
          icon={<ArrowUpCircle className="w-5 h-5" />}
          tone="rose"
          hint={income > 0 ? `${Math.round((expense / income) * 100)}% of income` : 'No income recorded'}
        />
        <StatCard
          label="Investments"
          value={formatPKR(netWorthInv)}
          icon={<TrendingUp className="w-5 h-5" />}
          tone="sky"
          hint={`${investments.length} active`}
        />
        <StatCard
          label="Total Debt"
          value={formatPKR(totalDebt)}
          icon={<CreditCard className="w-5 h-5" />}
          tone="amber"
          hint={`${debts.length} obligations`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Top expense categories</h2>
            <Link to="/expenses" className="text-xs text-emerald-700 hover:underline">View all</Link>
          </div>
          {catEntries.length === 0 ? (
            <div className="text-sm text-slate-500 py-8 text-center">No expenses recorded this month.</div>
          ) : (
            <div className="space-y-3">
              {catEntries.map(([cat, val]) => (
                <div key={cat}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700">{cat}</span>
                    <span className="text-slate-600">{formatPKR(val)}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: (val / catMax) * 100 + '%' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold text-slate-900 mb-1">Net Worth</h2>
          <p className="text-xs text-slate-500">Investments minus debts</p>
          <div className={`mt-4 text-3xl font-bold ${netWorth >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
            {formatPKR(netWorth)}
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Assets</span>
              <span className="font-semibold text-slate-900">{formatPKR(netWorthInv)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Liabilities</span>
              <span className="font-semibold text-slate-900">{formatPKR(totalDebt)}</span>
            </div>
            <div className="flex items-center justify-between border-t pt-3">
              <span className="text-slate-500">Monthly savings</span>
              <span className={`font-semibold ${income - expense >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                {formatPKR(income - expense)}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900">Recent transactions</h2>
          <Link to="/expenses" className="text-xs text-emerald-700 hover:underline">Manage</Link>
        </div>
        {recent.length === 0 ? (
          <div className="text-sm text-slate-500 py-8 text-center">No transactions yet.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recent.map((t) => (
              <div key={t.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      t.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    <Wallet className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">{t.category}</div>
                    <div className="text-xs text-slate-500">{t.note || '—'} · {formatDate(t.date)}</div>
                  </div>
                </div>
                <div className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {t.type === 'income' ? '+' : '-'} {formatPKR(t.amount)}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
