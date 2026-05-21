import React, { useState, useMemo } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import { ArrowUpRight, ArrowDownRight, DollarSign, PlusCircle, Trash2, Calendar } from 'lucide-react';

export default function Dashboard() {
  const {
    recentTransactions,
    totalIncome,
    totalExpense,
    balance,
    addTransaction,
    deleteTransaction,
    categories,
    categoryIcons
  } = useExpenses();

  // Form State
  const [type, setType] = useState('expense'); // 'income' or 'expense'
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  // Validation Errors
  const [errors, setErrors] = useState({});

  // Reset Form
  const resetForm = () => {
    setTitle('');
    setAmount('');
    setCategory('');
    setDate(new Date().toISOString().split('T')[0]);
    setNotes('');
    setErrors({});
  };

  // Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side Validation
    const tempErrors = {};
    if (!title.trim()) {
      tempErrors.title = 'Title is required';
    } else if (title.length > 50) {
      tempErrors.title = 'Title must be under 50 characters';
    }

    const parsedAmount = parseFloat(amount);
    if (!amount) {
      tempErrors.amount = 'Amount is required';
    } else if (isNaN(parsedAmount) || parsedAmount <= 0) {
      tempErrors.amount = 'Amount must be a positive number';
    }

    if (!category) {
      tempErrors.category = 'Please select a category';
    }

    if (!date) {
      tempErrors.date = 'Please select a date';
    }

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    // Add transaction via Context
    addTransaction({
      title: title.trim(),
      amount: parsedAmount,
      category,
      type,
      date,
      notes: notes.trim()
    });

    // Reset fields
    resetForm();
  };

  // Switch Categories list when type changes
  const handleTypeChange = (selectedType) => {
    setType(selectedType);
    setCategory(''); // reset category on type switch to avoid mismatch
  };

  // Format currency helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-title-desc">Overview of your financials, quick transactions, and recent balances.</p>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid-stats">
        {/* Balance Stat (Deep Black Card) */}
        <div className="card-stat dark">
          <div className="stat-header">
            <span className="stat-label">Total Balance</span>
            <div className="stat-icon-wrapper">
              <DollarSign size={20} />
            </div>
          </div>
          <div className="stat-value">{formatCurrency(balance)}</div>
          <div className="stat-footer">
            Net net liquid funds available
          </div>
        </div>

        {/* Income Stat (Light Card with Violet accents) */}
        <div className="card-stat light">
          <div className="stat-header">
            <span className="stat-label">Total Income</span>
            <div className="stat-icon-wrapper income">
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="stat-value" style={{ color: 'var(--color-success)' }}>
            {formatCurrency(totalIncome)}
          </div>
          <div className="stat-footer">
            <span className="trend-up">★ Earnings</span> accumulated
          </div>
        </div>

        {/* Expenses Stat (Light Card) */}
        <div className="card-stat light">
          <div className="stat-header">
            <span className="stat-label">Total Expense</span>
            <div className="stat-icon-wrapper expense">
              <ArrowDownRight size={20} />
            </div>
          </div>
          <div className="stat-value" style={{ color: 'var(--text-dark)' }}>
            {formatCurrency(totalExpense)}
          </div>
          <div className="stat-footer">
            <span className="trend-down">▲ Spending</span> tracked
          </div>
        </div>
      </div>

      {/* Main Grid: Form and Recent Logs */}
      <div className="dashboard-grid">
        {/* Left Side: Recent Transactions */}
        <div className="panel">
          <div className="panel-header">
            <h3>Recent Transactions</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Showing latest 5 entries</span>
          </div>

          <div className="transaction-list">
            {recentTransactions.length === 0 ? (
              <div className="empty-state">
                <Calendar className="empty-state-icon" />
                <h4>No transactions found</h4>
                <p>Add your first income or expense transaction to see it here.</p>
              </div>
            ) : (
              recentTransactions.map((tx) => (
                <div key={tx.id} className="transaction-item">
                  <div className="item-left">
                    <div className={`category-badge ${tx.type}`}>
                      {categoryIcons[tx.category] || '💸'}
                    </div>
                    <div className="item-details">
                      <h4>{tx.title}</h4>
                      <p>
                        {tx.category} • {tx.date}
                        {tx.notes && ` • "${tx.notes}"`}
                      </p>
                    </div>
                  </div>
                  <div className="item-right">
                    <span className={`item-amount ${tx.type}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                    <div className="item-actions">
                      <button
                        className="btn-icon-only btn-danger"
                        onClick={() => deleteTransaction(tx.id)}
                        title="Delete Transaction"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Quick Add Form */}
        <div className="panel">
          <h3>Quick Add</h3>
          <p style={{ fontSize: '0.8rem', marginBottom: 'var(--spacing-md)' }}>Log a new transaction instantly.</p>

          <form onSubmit={handleSubmit}>
            {/* Toggle Income/Expense */}
            <div className="btn-toggle-group">
              <button
                type="button"
                className={`btn-toggle ${type === 'expense' ? 'active expense' : ''}`}
                onClick={() => handleTypeChange('expense')}
              >
                Expense
              </button>
              <button
                type="button"
                className={`btn-toggle ${type === 'income' ? 'active income' : ''}`}
                onClick={() => handleTypeChange('income')}
              >
                Income
              </button>
            </div>

            {/* Title */}
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                placeholder="e.g. Weekly Grocery Run"
                className={`input-control ${errors.title ? 'error' : ''}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {errors.title && <div className="form-error-msg">{errors.title}</div>}
            </div>

            {/* Amount */}
            <div className="form-group">
              <label className="form-label">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                className={`input-control ${errors.amount ? 'error' : ''}`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              {errors.amount && <div className="form-error-msg">{errors.amount}</div>}
            </div>

            {/* Category Select */}
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className={`input-control ${errors.category ? 'error' : ''}`}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                {categories[type].map((cat) => (
                  <option key={cat} value={cat}>
                    {categoryIcons[cat]} {cat}
                  </option>
                ))}
              </select>
              {errors.category && <div className="form-error-msg">{errors.category}</div>}
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                className={`input-control ${errors.date ? 'error' : ''}`}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              {errors.date && <div className="form-error-msg">{errors.date}</div>}
            </div>

            {/* Optional Notes */}
            <div className="form-group">
              <label className="form-label">Notes (Optional)</label>
              <textarea
                placeholder="Details, receipts, or notes..."
                className="input-control"
                style={{ height: '70px', resize: 'none' }}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              <PlusCircle size={18} />
              Add Transaction
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
