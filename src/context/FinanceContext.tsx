import { createContext, useContext, useEffect, useState } from 'react';
import type { Transaction, Investment, Debt, Budget } from '@/types';

type FinanceState = {
  transactions: Transaction[];
  investments: Investment[];
  debts: Debt[];
  budgets: Budget[];
};

type FinanceContextValue = FinanceState & {
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addInvestment: (i: Omit<Investment, 'id'>) => void;
  updateInvestment: (id: string, patch: Partial<Investment>) => void;
  deleteInvestment: (id: string) => void;
  addDebt: (d: Omit<Debt, 'id'>) => void;
  updateDebt: (id: string, patch: Partial<Debt>) => void;
  deleteDebt: (id: string) => void;
  setBudget: (b: Budget) => void;
  removeBudget: (category: string) => void;
  resetAll: () => void;
};

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

const KEY = 'hisaab-pk:finance';

function seed(): FinanceState {
  const today = new Date();
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const d = (offset: number) => {
    const x = new Date(today);
    x.setDate(x.getDate() - offset);
    return iso(x);
  };
  return {
    transactions: [
      { id: 't1', type: 'income', amount: 150000, category: 'Salary', note: 'Monthly salary', date: d(2) },
      { id: 't2', type: 'expense', amount: 25000, category: 'Rent', note: 'Apartment rent', date: d(1) },
      { id: 't3', type: 'expense', amount: 8500, category: 'Groceries', note: 'Imtiaz Super Market', date: d(3) },
      { id: 't4', type: 'expense', amount: 4200, category: 'Utilities', note: 'K-Electric bill', date: d(5) },
      { id: 't5', type: 'expense', amount: 3000, category: 'Transport', note: 'Petrol', date: d(4) },
      { id: 't6', type: 'expense', amount: 5000, category: 'Zakat & Charity', note: 'Monthly sadaqah', date: d(6) },
    ],
    investments: [
      { id: 'i1', name: 'PSX Index Fund', type: 'Mutual Funds', investedAmount: 100000, currentValue: 118500, startDate: d(120) },
      { id: 'i2', name: 'Gold (10 Tola)', type: 'Gold', investedAmount: 250000, currentValue: 295000, startDate: d(365) },
      { id: 'i3', name: 'Behbood Savings', type: 'National Savings', investedAmount: 500000, currentValue: 545000, startDate: d(200) },
    ],
    debts: [
      { id: 'd1', name: 'Car Loan — Toyota', type: 'Loan', principal: 1500000, outstanding: 950000, interestRate: 16, monthlyPayment: 35000, dueDate: '2027-06-15', lender: 'Meezan Bank' },
      { id: 'd2', name: 'HBL Credit Card', type: 'Credit Card', principal: 80000, outstanding: 42000, interestRate: 30, monthlyPayment: 8000, lender: 'HBL' },
    ],
    budgets: [
      { category: 'Groceries', limit: 25000 },
      { category: 'Food', limit: 15000 },
      { category: 'Transport', limit: 10000 },
      { category: 'Entertainment', limit: 8000 },
    ],
  };
}

export function FinanceProvider({ children }: { children: any }) {
  const [state, setState] = useState<FinanceState>({ transactions: [], investments: [], debts: [], budgets: [] });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        setState(JSON.parse(raw));
      } else {
        const s = seed();
        setState(s);
        localStorage.setItem(KEY, JSON.stringify(s));
      }
    } catch (e: any) {
      console.warn('finance load failed', e.message);
      setState(seed());
    }
  }, []);

  useEffect(() => {
    if (state.transactions.length || state.investments.length || state.debts.length || state.budgets.length) {
      localStorage.setItem(KEY, JSON.stringify(state));
    }
  }, [state]);

  function id() {
    return Math.random().toString(36).slice(2, 10);
  }

  const value: FinanceContextValue = {
    ...state,
    addTransaction: (t) => setState((s) => ({ ...s, transactions: [{ ...t, id: id() }, ...s.transactions] })),
    deleteTransaction: (tid) => setState((s) => ({ ...s, transactions: s.transactions.filter((x) => x.id !== tid) })),
    addInvestment: (i) => setState((s) => ({ ...s, investments: [{ ...i, id: id() }, ...s.investments] })),
    updateInvestment: (iid, patch) =>
      setState((s) => ({ ...s, investments: s.investments.map((x) => (x.id === iid ? { ...x, ...patch } : x)) })),
    deleteInvestment: (iid) => setState((s) => ({ ...s, investments: s.investments.filter((x) => x.id !== iid) })),
    addDebt: (d) => setState((s) => ({ ...s, debts: [{ ...d, id: id() }, ...s.debts] })),
    updateDebt: (did, patch) =>
      setState((s) => ({ ...s, debts: s.debts.map((x) => (x.id === did ? { ...x, ...patch } : x)) })),
    deleteDebt: (did) => setState((s) => ({ ...s, debts: s.debts.filter((x) => x.id !== did) })),
    setBudget: (b) =>
      setState((s) => {
        const exists = s.budgets.find((x) => x.category === b.category);
        const budgets = exists ? s.budgets.map((x) => (x.category === b.category ? b : x)) : [...s.budgets, b];
        return { ...s, budgets };
      }),
    removeBudget: (category) => setState((s) => ({ ...s, budgets: s.budgets.filter((x) => x.category !== category) })),
    resetAll: () => {
      const s = seed();
      setState(s);
      localStorage.setItem(KEY, JSON.stringify(s));
    },
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
}
