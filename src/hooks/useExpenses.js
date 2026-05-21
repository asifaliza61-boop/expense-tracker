import { useContext, useMemo } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

/**
 * Custom hook to consume and calculate expense tracker statistics.
 */
export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }

  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    categories,
    categoryIcons
  } = context;

  // Memoized Calculations
  const stats = useMemo(() => {
    let incomeSum = 0;
    let expenseSum = 0;

    transactions.forEach((tx) => {
      if (tx.type === 'income') {
        incomeSum += tx.amount;
      } else if (tx.type === 'expense') {
        expenseSum += tx.amount;
      }
    });

    return {
      totalIncome: incomeSum,
      totalExpense: expenseSum,
      balance: incomeSum - expenseSum
    };
  }, [transactions]);

  // Recent Transactions (Limit to 5)
  const recentTransactions = useMemo(() => {
    return transactions.slice(0, 5);
  }, [transactions]);

  // Category Distribution (Only for Expenses)
  const categoryExpenses = useMemo(() => {
    const map = {};
    let totalExpenseAmount = 0;

    transactions.forEach((tx) => {
      if (tx.type === 'expense') {
        map[tx.category] = (map[tx.category] || 0) + tx.amount;
        totalExpenseAmount += tx.amount;
      }
    });

    return Object.keys(map).map((catName) => {
      const amount = map[catName];
      return {
        name: catName,
        value: Number(amount.toFixed(2)),
        percentage: totalExpenseAmount > 0 ? Number(((amount / totalExpenseAmount) * 100).toFixed(1)) : 0,
        icon: categoryIcons[catName] || '💸'
      };
    }).sort((a, b) => b.value - a.value);
  }, [transactions, categoryIcons]);

  // Monthly Breakdown (Income vs Expenses)
  const monthlyData = useMemo(() => {
    const monthlyMap = {};

    transactions.forEach((tx) => {
      const dateObj = new Date(tx.date);
      // Fallback if date is invalid
      const monthYearStr = isNaN(dateObj.getTime())
        ? 'Other'
        : dateObj.toLocaleDateString('default', { month: 'short', year: '2-digit' });

      if (!monthlyMap[monthYearStr]) {
        monthlyMap[monthYearStr] = { month: monthYearStr, income: 0, expense: 0 };
      }

      if (tx.type === 'income') {
        monthlyMap[monthYearStr].income += tx.amount;
      } else if (tx.type === 'expense') {
        monthlyMap[monthYearStr].expense += tx.amount;
      }
    });

    // Sort by chronological date
    return Object.keys(monthlyMap)
      .map((key) => ({
        ...monthlyMap[key],
        income: Number(monthlyMap[key].income.toFixed(2)),
        expense: Number(monthlyMap[key].expense.toFixed(2))
      }))
      .reverse(); // Standard transactions list is newest first, so we reverse it to chronological order for charts!
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    categories,
    categoryIcons,
    recentTransactions,
    totalIncome: stats.totalIncome,
    totalExpense: stats.totalExpense,
    balance: stats.balance,
    categoryExpenses,
    monthlyData
  };
}
