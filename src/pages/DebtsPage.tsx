import { useState } from 'react';
import { Plus, Trash2, CreditCard } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import ProgressBar from '@/components/ui/ProgressBar';
import { useFinance } from '@/context/FinanceContext';
import type { DebtType } from '@/types';
import { formatPKR, formatDate } from '@/lib/format';

const types: DebtType[] = ['Loan', 'Credit Card', 'Personal Borrowing', 'Mortgage', 'Other'];

export default function DebtsPage() {
  const { debts, addDebt, deleteDebt, updateDebt } = useFinance();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    type: 'Loan' as DebtType,
    principal: '',
    outstanding: '',
    interestRate: '',
    monthlyPayment: '',
    dueDate: '',
    lender: '',
  });

  function submit() {
    const p = parseFloat(form.principal);
    const o = parseFloat(form.outstanding);
    if (!form.name || !p) return;
    addDebt({
      name: form.name,
      type: form.type,
      principal: p,
      outstanding: o || p,
      interestRate: parseFloat(form.interestRate) || 0,
      monthlyPayment: parseFloat(form.monthlyPayment) || 0,
      dueDate: form.dueDate || undefined,
      lender: form.lender || undefined,
    });
    setForm({ name: '', type: 'Loan', principal: '', outstanding: '', interestRate: '', monthlyPayment: '', dueDate: '', lender: '' });
    setOpen(false);
  }

  const totalOutstanding = debts.reduce((s, d) => s + d.outstanding, 0);
  const totalMonthly = debts.reduce((s, d) => s + d.monthlyPayment, 0);
  const totalPrincipal = debts.reduce((s, d) => s + d.principal, 0);
  const paidOff = totalPrincipal - totalOutstanding;

  function makePayment(id: string, amount: number) {
    const d = debts.find((x) => x.id === id);
    if (!d) return;
    const newOutstanding = Math.max(0, d.outstanding - amount);
    updateDebt(id, { outstanding: newOutstanding });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Debts & Liabilities</h1>
          <p className="text-sm text-slate-500">Monitor loans, credit cards & borrowings</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4" /> Add Debt
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Total Outstanding</div>
          <div className="mt-2 text-2xl font-bold text-rose-600">{formatPKR(totalOutstanding)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Paid Off</div>
          <div className="mt-2 text-2xl font-bold text-emerald-700">{formatPKR(paidOff)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Monthly Payments</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{formatPKR(totalMonthly)}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {debts.length === 0 ? (
          <Card className="p-12 text-center text-sm text-slate-500 lg:col-span-2">
            No debts tracked. Add a loan or credit card to get started.
          </Card>
        ) : (
          debts.map((d) => {
            const progress = d.principal > 0 ? ((d.principal - d.outstanding) / d.principal) * 100 : 0;
            const tone = progress > 66 ? 'emerald' : progress > 33 ? 'amber' : 'rose';
            return (
              <Card key={d.id} className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{d.name}</div>
                      <div className="text-xs text-slate-500">{d.type} {d.lender ? `· ${d.lender}` : ''}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteDebt(d.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="text-xs text-slate-500">Outstanding</div>
                    <div className="font-semibold text-slate-900">{formatPKR(d.outstanding)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Principal</div>
                    <div className="font-semibold text-slate-900">{formatPKR(d.principal)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Interest Rate</div>
                    <div className="font-semibold text-slate-900">{d.interestRate}% p.a.</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Monthly</div>
                    <div className="font-semibold text-slate-900">{formatPKR(d.monthlyPayment)}</div>
                  </div>
                </div>

                {d.dueDate && (
                  <div className="mt-3 text-xs text-slate-500">Due by: {formatDate(d.dueDate)}</div>
                )}

                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">{progress.toFixed(0)}% paid</span>
                    <span className="text-slate-500">{formatPKR(d.principal - d.outstanding)} of {formatPKR(d.principal)}</span>
                  </div>
                  <ProgressBar value={progress} tone={tone} />
                </div>

                {d.monthlyPayment > 0 && d.outstanding > 0 && (
                  <div className="mt-4">
                    <Button size="sm" variant="secondary" onClick={() => makePayment(d.id, d.monthlyPayment)}>
                      Record monthly payment ({formatPKR(d.monthlyPayment)})
                    </Button>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Debt / Liability">
        <div className="space-y-3">
          <Input
            label="Name"
            type="text"
            placeholder="e.g. Car Loan"
            value={form.name}
            onChange={(e: any) => setForm({ ...form, name: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Type"
              value={form.type}
              onChange={(e: any) => setForm({ ...form, type: e.target.value })}
            >
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
            <Input
              label="Lender (optional)"
              type="text"
              placeholder="e.g. Meezan Bank"
              value={form.lender}
              onChange={(e: any) => setForm({ ...form, lender: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Principal (PKR)"
              type="number"
              placeholder="1500000"
              value={form.principal}
              onChange={(e: any) => setForm({ ...form, principal: e.target.value })}
            />
            <Input
              label="Outstanding (PKR)"
              type="number"
              placeholder="950000"
              value={form.outstanding}
              onChange={(e: any) => setForm({ ...form, outstanding: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Interest Rate (% p.a.)"
              type="number"
              placeholder="16"
              value={form.interestRate}
              onChange={(e: any) => setForm({ ...form, interestRate: e.target.value })}
            />
            <Input
              label="Monthly Payment"
              type="number"
              placeholder="35000"
              value={form.monthlyPayment}
              onChange={(e: any) => setForm({ ...form, monthlyPayment: e.target.value })}
            />
          </div>
          <Input
            label="Due Date (optional)"
            type="date"
            value={form.dueDate}
            onChange={(e: any) => setForm({ ...form, dueDate: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit}>Save Debt</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
