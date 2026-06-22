import { useState } from 'react';
import { Trash2, RotateCcw, User as UserIcon, Info } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { useAuth } from '@/context/AuthContext';
import { useFinance } from '@/context/FinanceContext';

export default function SettingsPage() {
  const { user } = useAuth();
  const { resetAll, transactions, investments, debts, budgets } = useFinance();
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleReset() {
    resetAll();
    setConfirmOpen(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Manage your profile and app data</p>
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <UserIcon className="w-4 h-4" /> Profile
        </h2>
        {user ? (
          <div className="flex items-center gap-4">
            {user.avatarUrl && (
              <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-full" />
            )}
            <div>
              <div className="text-sm font-semibold text-slate-900">{user.name}</div>
              <div className="text-xs text-slate-500">{user.email}</div>
              <div className="text-xs text-slate-400 mt-1 capitalize">Signed in via {user.provider}</div>
            </div>
          </div>
        ) : (
          <div className="text-sm text-slate-500">Not signed in.</div>
        )}
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Info className="w-4 h-4" /> Data Summary
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-slate-50">
            <div className="text-xs text-slate-500">Transactions</div>
            <div className="font-semibold text-slate-900">{transactions.length}</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50">
            <div className="text-xs text-slate-500">Investments</div>
            <div className="font-semibold text-slate-900">{investments.length}</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50">
            <div className="text-xs text-slate-500">Debts</div>
            <div className="font-semibold text-slate-900">{debts.length}</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50">
            <div className="text-xs text-slate-500">Budgets</div>
            <div className="font-semibold text-slate-900">{budgets.length}</div>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          All data is stored locally in your browser. Connect a database to sync across devices.
        </p>
      </Card>

      <Card className="p-5 border-rose-200">
        <h2 className="font-semibold text-rose-700 mb-2 flex items-center gap-2">
          <Trash2 className="w-4 h-4" /> Danger Zone
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Reset all financial data back to the demo seed. This cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          <RotateCcw className="w-4 h-4" /> Reset All Data
        </Button>
      </Card>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Reset all data?">
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            This will erase all your transactions, investments, debts and budgets and restore the demo seed. Continue?
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleReset}>Yes, reset</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
