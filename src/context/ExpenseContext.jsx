import React, { createContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create the context
export const ExpenseContext = createContext(null);

// Default starting transactions to give a beautiful first-use UX!
const DEFAULT_TRANSACTIONS = [
  {
    id: '1',
    title: 'Salary Credit',
    amount: 5200,
    category: 'Salary',
    type: 'income',
    date: '2026-05-01',
    notes: 'Monthly standard salary payout'
  },
  {
    id: '2',
    title: 'House Rent',
    amount: 1500,
    category: 'Rent & Housing',
    type: 'expense',
    date: '2026-05-02',
    notes: 'Apartment rent billing'
  },
  {
    id: '3',
    title: 'Groceries Market',
    amount: 245.5,
    category: 'Food & Dining',
    type: 'expense',
    date: '2026-05-15',
    notes: 'Wholefoods fresh groceries'
  },
  {
    id: '4',
    title: 'Freelance Design Project',
    amount: 1850,
    category: 'Freelance',
    type: 'income',
    date: '2026-05-18',
    notes: 'Sleek UI Design for client landing page'
  },
  {
    id: '5',
    title: 'Electricity & Gas Bill',
    amount: 112.8,
    category: 'Utilities',
    type: 'expense',
    date: '2026-05-19',
    notes: 'Quarterly power utility billing'
  },
  {
    id: '6',
    title: 'Cinema & Dinner',
    amount: 85,
    category: 'Entertainment',
    type: 'expense',
    date: '2026-05-20',
    notes: 'Sci-fi movie night with friends'
  }
];

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other Income'],
  expense: [
    'Food & Dining',
    'Rent & Housing',
    'Utilities',
    'Transportation',
    'Entertainment',
    'Shopping',
    'Healthcare',
    'Education',
    'Travel',
    'Other Expense'
  ]
};

export const CATEGORY_ICONS = {
  // Income
  Salary: '💰',
  Freelance: '💻',
  Investments: '📈',
  Gifts: '🎁',
  'Other Income': '💵',
  // Expense
  'Food & Dining': '🍔',
  'Rent & Housing': '🏠',
  Utilities: '⚡',
  Transportation: '🚗',
  Entertainment: '🍿',
  Shopping: '🛍️',
  Healthcare: '🏥',
  Education: '📚',
  Travel: '✈️',
  'Other Expense': '💸'
};

export function ExpenseProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage('expense_tracker_transactions', DEFAULT_TRANSACTIONS);
  const [user, setUser] = useLocalStorage('expense_tracker_user', { name: 'Binary User', email: 'binary@finance.app' });

  // CREATE
  const addTransaction = useCallback((newTransaction) => {
    setTransactions((prev) => [
      {
        ...newTransaction,
        id: Date.now().toString(),
        amount: parseFloat(newTransaction.amount)
      },
      ...prev
    ]);
  }, [setTransactions]);

  // UPDATE
  const updateTransaction = useCallback((id, updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updatedTransaction, amount: parseFloat(updatedTransaction.amount) }
          : item
      )
    );
  }, [setTransactions]);

  // DELETE
  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  }, [setTransactions]);

  // AUTH LOGIN
  const login = useCallback((email, password) => {
    // Elegant mock sign-in validation
    const nameFromEmail = email.split('@')[0];
    const capitalizedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    
    setUser({
      name: capitalizedName || 'Binary User',
      email: email
    });
    return true;
  }, [setUser]);

  // AUTH LOGOUT
  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        categories: CATEGORIES,
        categoryIcons: CATEGORY_ICONS,
        user,
        login,
        logout
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}
