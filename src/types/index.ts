export type TransactionType = 'income' | 'expense';

export type ExpenseCategory =
  | 'Groceries'
  | 'Utilities'
  | 'Rent'
  | 'Transport'
  | 'Food'
  | 'Education'
  | 'Health'
  | 'Entertainment'
  | 'Shopping'
  | 'Zakat & Charity'
  | 'Salary'
  | 'Business'
  | 'Other';

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  category: ExpenseCategory;
  note?: string;
  date: string; // ISO date
};

export type InvestmentType =
  | 'Stocks (PSX)'
  | 'Mutual Funds'
  | 'Sukuk'
  | 'National Savings'
  | 'Gold'
  | 'Real Estate'
  | 'Crypto'
  | 'Foreign Currency'
  | 'Other';

export type Investment = {
  id: string;
  name: string;
  type: InvestmentType;
  investedAmount: number;
  currentValue: number;
  startDate: string;
  note?: string;
};

export type DebtType = 'Loan' | 'Credit Card' | 'Personal Borrowing' | 'Mortgage' | 'Other';

export type Debt = {
  id: string;
  name: string;
  type: DebtType;
  principal: number;
  outstanding: number;
  interestRate: number; // annual %
  monthlyPayment: number;
  dueDate?: string;
  lender?: string;
};

export type Budget = {
  category: ExpenseCategory;
  limit: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  provider: 'google' | 'facebook' | 'guest';
};
