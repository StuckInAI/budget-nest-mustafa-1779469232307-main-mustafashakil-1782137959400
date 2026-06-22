import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import ProgressBar from '@/components/ui/ProgressBar';
import { useFinance } from '@/context/FinanceContext';
import type { ExpenseCategory } from '@/types';
import { formatPKR, currentMonthKey, monthKey } from '@/lib/format';

const categories: ExpenseCategory[] = [
  'Groceries', 'Utilities', 'Rent', 'Transport', 'Food', 'Education', 'Health',
  'Entertainment', 'Shopping', 'Zakat & Charity', 'Other',
];

export default function BudgetPage() {
  const { budgets, setBudget, removeBudget, transactions } = useFinance();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<{ category: ExpenseCategory; limit: string }>({ category: 'Groceries', limit: '' });

  const mk = currentMonthKey();
  const monthlyExpense: Record<string, number> = {};
  transactions
    .filter((t) => t.type === 'expense' && monthKey(t.date) === mk)
    .forEach((t) => {
      monthlyExpense[t.category] = (monthlyExpense[t.category] || 0) + t.amount;
    });

  function submit() {
    const lim = parseFloat(form.limit);
    if (!lim || lim <= 0) return;
    setBudget({ category: form.category, limit: lim });
    setForm({ category: 'Groceries', limit: '' });
    setOpen(false);
  }

  const totalLimit = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgets.reduce((s, b) => s + (monthlyExpense[b.category] || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Monthly Budget</h1>
          <p className="text-sm text-slate-500">Set category limits and track your spending discipline</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4" /> Set Budget
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Total Budget</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{formatPKR(totalLimit)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Spent So Far</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{formatPKR(totalSpent)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Remaining</div>
          <div className={`mt-2 text-2xl font-bold ${totalLimit - totalSpent >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
            {formatPKR(totalLimit - totalSpent)}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Category budgets</h2>
        {budgets.length === 0 ? (
          <div className="text-sm text-slate-500 py-12 text-center">
            No budgets set yet. Click "Set Budget" to define your first one.
          </div>
        ) : (
          <div className="space-y-5">
            {budgets.map((b) => {
              const spent = monthlyExpense[b.category] || 0;
              const pct = (spent / b.limit) * 100;
              const tone = pct < 70 ? 'emerald' : pct < 100 ? 'amber' : 'rose';
              return (
                <div key={b.category}>
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{b.category}</div>
                      <div className="text-xs text-slate-500">{formatPKR(spent)} of {formatPKR(b.limit)}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-semibold ${tone === 'rose' ? 'text-rose-600' : tone === 'amber' ? 'text-amber-600' : 'text-emerald-700'}`}>
                        {pct.toFixed(0)}%
                      </span>
                      <button
                        onClick={() => removeBudget(b.category)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <ProgressBar value={pct} tone={tone} />
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Set Category Budget">
        <div className="space-y-3">
          <Select
            label="Category"
            value={form.category}
            onChange={(e: any) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
          <Input
            label="Monthly Limit (PKR)"
            type="number"
            placeholder="e.g. 25000"
            value={form.limit}
            onChange={(e: any) => setForm({ ...form, limit: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit}>Save Budget</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
