import { useState } from 'react';
import { Plus, Trash2, Filter } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useFinance } from '@/context/FinanceContext';
import type { ExpenseCategory, TransactionType } from '@/types';
import { formatPKR, formatDate } from '@/lib/format';

const categories: ExpenseCategory[] = [
  'Groceries', 'Utilities', 'Rent', 'Transport', 'Food', 'Education', 'Health',
  'Entertainment', 'Shopping', 'Zakat & Charity', 'Salary', 'Business', 'Other',
];

export default function ExpensesPage() {
  const { transactions, addTransaction, deleteTransaction } = useFinance();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | TransactionType>('all');

  const [form, setForm] = useState({
    type: 'expense' as TransactionType,
    amount: '',
    category: 'Groceries' as ExpenseCategory,
    note: '',
    date: new Date().toISOString().slice(0, 10),
  });

  function submit() {
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) return;
    addTransaction({
      type: form.type,
      amount: amt,
      category: form.category,
      note: form.note || undefined,
      date: form.date,
    });
    setForm({ type: 'expense', amount: '', category: 'Groceries', note: '', date: new Date().toISOString().slice(0, 10) });
    setOpen(false);
  }

  const filtered = transactions.filter((t) => filter === 'all' || t.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Expenses & Income</h1>
          <p className="text-sm text-slate-500">Track every rupee in and out</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4" /> Add Transaction
        </Button>
      </div>

      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-slate-500" />
          <div className="flex gap-1">
            {(['all', 'income', 'expense'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize ${
                  filter === f ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-sm text-slate-500 py-12 text-center">No transactions yet. Click "Add Transaction" to get started.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((t) => (
              <div key={t.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold ${
                      t.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {t.category.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900 truncate">{t.category}</div>
                    <div className="text-xs text-slate-500 truncate">{t.note || '—'} · {formatDate(t.date)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {t.type === 'income' ? '+' : '-'} {formatPKR(t.amount)}
                  </div>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Transaction">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setForm({ ...form, type: 'expense' })}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${form.type === 'expense' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'}`}
            >
              Expense
            </button>
            <button
              onClick={() => setForm({ ...form, type: 'income' })}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${form.type === 'income' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'}`}
            >
              Income
            </button>
          </div>
          <Input
            label="Amount (PKR)"
            type="number"
            placeholder="e.g. 5000"
            value={form.amount}
            onChange={(e: any) => setForm({ ...form, amount: e.target.value })}
          />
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
            label="Note (optional)"
            type="text"
            placeholder="e.g. Imtiaz groceries"
            value={form.note}
            onChange={(e: any) => setForm({ ...form, note: e.target.value })}
          />
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(e: any) => setForm({ ...form, date: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit}>Save Transaction</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
