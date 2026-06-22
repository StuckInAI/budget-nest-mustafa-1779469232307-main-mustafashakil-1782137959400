import { useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useFinance } from '@/context/FinanceContext';
import type { InvestmentType } from '@/types';
import { formatPKR, formatDate } from '@/lib/format';

const types: InvestmentType[] = [
  'Stocks (PSX)', 'Mutual Funds', 'Sukuk', 'National Savings', 'Gold',
  'Real Estate', 'Crypto', 'Foreign Currency', 'Other',
];

export default function InvestmentsPage() {
  const { investments, addInvestment, deleteInvestment } = useFinance();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    type: 'Stocks (PSX)' as InvestmentType,
    investedAmount: '',
    currentValue: '',
    startDate: new Date().toISOString().slice(0, 10),
    note: '',
  });

  function submit() {
    const inv = parseFloat(form.investedAmount);
    const cur = parseFloat(form.currentValue);
    if (!form.name || !inv || inv <= 0) return;
    addInvestment({
      name: form.name,
      type: form.type,
      investedAmount: inv,
      currentValue: cur || inv,
      startDate: form.startDate,
      note: form.note || undefined,
    });
    setForm({ name: '', type: 'Stocks (PSX)', investedAmount: '', currentValue: '', startDate: new Date().toISOString().slice(0, 10), note: '' });
    setOpen(false);
  }

  const totalInvested = investments.reduce((s, i) => s + i.investedAmount, 0);
  const totalValue = investments.reduce((s, i) => s + i.currentValue, 0);
  const totalReturn = totalValue - totalInvested;
  const returnPct = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Investments</h1>
          <p className="text-sm text-slate-500">Track PSX stocks, mutual funds, gold, savings & more</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="w-4 h-4" /> Add Investment
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Total Invested</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{formatPKR(totalInvested)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Current Value</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{formatPKR(totalValue)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">Total Return</div>
          <div className={`mt-2 text-2xl font-bold ${totalReturn >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
            {totalReturn >= 0 ? '+' : ''}{formatPKR(totalReturn)}
          </div>
          <div className={`mt-1 text-xs font-medium ${totalReturn >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
            {returnPct.toFixed(2)}%
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Holdings</h2>
        {investments.length === 0 ? (
          <div className="text-sm text-slate-500 py-12 text-center">No investments tracked yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-slate-500 border-b border-slate-200">
                  <th className="py-2 pr-3">Name</th>
                  <th className="py-2 pr-3">Type</th>
                  <th className="py-2 pr-3 text-right">Invested</th>
                  <th className="py-2 pr-3 text-right">Current</th>
                  <th className="py-2 pr-3 text-right">Return</th>
                  <th className="py-2 pr-3">Since</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {investments.map((i) => {
                  const ret = i.currentValue - i.investedAmount;
                  const pct = (ret / i.investedAmount) * 100;
                  return (
                    <tr key={i.id} className="border-b border-slate-100">
                      <td className="py-3 pr-3 font-medium text-slate-900">{i.name}</td>
                      <td className="py-3 pr-3 text-slate-600">{i.type}</td>
                      <td className="py-3 pr-3 text-right text-slate-900">{formatPKR(i.investedAmount)}</td>
                      <td className="py-3 pr-3 text-right text-slate-900">{formatPKR(i.currentValue)}</td>
                      <td className={`py-3 pr-3 text-right font-medium ${ret >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                        <div className="flex items-center justify-end gap-1">
                          {ret >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {pct.toFixed(1)}%
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-slate-600">{formatDate(i.startDate)}</td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => deleteInvestment(i.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Investment">
        <div className="space-y-3">
          <Input
            label="Name"
            type="text"
            placeholder="e.g. Engro Corp shares"
            value={form.name}
            onChange={(e: any) => setForm({ ...form, name: e.target.value })}
          />
          <Select
            label="Type"
            value={form.type}
            onChange={(e: any) => setForm({ ...form, type: e.target.value })}
          >
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Select>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Amount Invested (PKR)"
              type="number"
              placeholder="100000"
              value={form.investedAmount}
              onChange={(e: any) => setForm({ ...form, investedAmount: e.target.value })}
            />
            <Input
              label="Current Value (PKR)"
              type="number"
              placeholder="110000"
              value={form.currentValue}
              onChange={(e: any) => setForm({ ...form, currentValue: e.target.value })}
            />
          </div>
          <Input
            label="Start Date"
            type="date"
            value={form.startDate}
            onChange={(e: any) => setForm({ ...form, startDate: e.target.value })}
          />
          <Input
            label="Note (optional)"
            type="text"
            value={form.note}
            onChange={(e: any) => setForm({ ...form, note: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit}>Save Investment</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
