import React, { useState, useMemo } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import { Search, Edit2, Trash2, SlidersHorizontal, X, FileText } from 'lucide-react';

export default function History() {
  const {
    transactions,
    deleteTransaction,
    updateTransaction,
    categories,
    categoryIcons
  } = useExpenses();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [filterCategory, setFilterCategory] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Edit Modal State
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editType, setEditType] = useState('expense');
  const [editDate, setEditDate] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editErrors, setEditErrors] = useState({});

  // Memoized Filtered Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      // 1. Search term match (Title or Notes)
      const matchesSearch =
        tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (tx.notes && tx.notes.toLowerCase().includes(searchTerm.toLowerCase()));

      // 2. Type match
      const matchesType = filterType === 'all' || tx.type === filterType;

      // 3. Category match
      const matchesCategory = filterCategory === 'all' || tx.category === filterCategory;

      // 4. Date range match
      let matchesDate = true;
      if (startDate) {
        matchesDate = matchesDate && tx.date >= startDate;
      }
      if (endDate) {
        matchesDate = matchesDate && tx.date <= endDate;
      }

      return matchesSearch && matchesType && matchesCategory && matchesDate;
    });
  }, [transactions, searchTerm, filterType, filterCategory, startDate, endDate]);

  // Open Edit Modal
  const handleStartEdit = (tx) => {
    setEditingTransaction(tx);
    setEditTitle(tx.title);
    setEditAmount(tx.amount.toString());
    setEditCategory(tx.category);
    setEditType(tx.type);
    setEditDate(tx.date);
    setEditNotes(tx.notes || '');
    setEditErrors({});
  };

  // Close Edit Modal
  const handleCloseEdit = () => {
    setEditingTransaction(null);
    setEditErrors({});
  };

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();

    // Validate
    const tempErrors = {};
    if (!editTitle.trim()) {
      tempErrors.title = 'Title is required';
    }

    const parsedAmount = parseFloat(editAmount);
    if (!editAmount) {
      tempErrors.amount = 'Amount is required';
    } else if (isNaN(parsedAmount) || parsedAmount <= 0) {
      tempErrors.amount = 'Amount must be positive';
    }

    if (!editCategory) {
      tempErrors.category = 'Category is required';
    }

    if (!editDate) {
      tempErrors.date = 'Date is required';
    }

    if (Object.keys(tempErrors).length > 0) {
      setEditErrors(tempErrors);
      return;
    }

    // Perform Update
    updateTransaction(editingTransaction.id, {
      title: editTitle.trim(),
      amount: parsedAmount,
      category: editCategory,
      type: editType,
      date: editDate,
      notes: editNotes.trim()
    });

    handleCloseEdit();
  };

  // Handle type change inside Edit modal (adjust category if invalid)
  const handleEditTypeChange = (selectedType) => {
    setEditType(selectedType);
    setEditCategory(''); // Reset category to avoid mismatch
  };

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterCategory('all');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Transaction History</h1>
          <p className="page-title-desc">Search, filter, and modify your records.</p>
        </div>
        {/* Reset Filters button */}
        {(searchTerm || filterType !== 'all' || filterCategory !== 'all' || startDate || endDate) && (
          <button className="btn btn-secondary" onClick={handleClearFilters}>
            Clear Filters
          </button>
        )}
      </div>

      {/* Filter panel */}
      <div className="panel">
        <div className="filters-bar">
          {/* Search bar */}
          <div className="search-wrapper">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search title, details..."
              className="input-control"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Type dropdown */}
          <select
            className="input-control filter-select"
            value={filterType}
            onChange={(e) => {
              setFilterType(e.target.value);
              setFilterCategory('all'); // reset category when type changes
            }}
          >
            <option value="all">All Types</option>
            <option value="income">Income Only</option>
            <option value="expense">Expense Only</option>
          </select>

          {/* Category dropdown */}
          <select
            className="input-control filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {filterType === 'all' ? (
              // Show all categories
              [...categories.income, ...categories.expense].map((cat) => (
                <option key={cat} value={cat}>
                  {categoryIcons[cat]} {cat}
                </option>
              ))
            ) : (
              // Show type-specific categories
              categories[filterType].map((cat) => (
                <option key={cat} value={cat}>
                  {categoryIcons[cat]} {cat}
                </option>
              ))
            )}
          </select>

          {/* Start Date */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>From</span>
            <input
              type="date"
              className="input-control"
              style={{ width: '150px' }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          {/* End Date */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>To</span>
            <input
              type="date"
              className="input-control"
              style={{ width: '150px' }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="panel">
        <div className="panel-header">
          <h3>Records</h3>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            {filteredTransactions.length} transaction{filteredTransactions.length === 1 ? '' : 's'} matching
          </span>
        </div>

        <div className="transaction-list">
          {filteredTransactions.length === 0 ? (
            <div className="empty-state">
              <FileText className="empty-state-icon" />
              <h4>No records match filters</h4>
              <p>Try modifying your keyword, date range, or category selectors.</p>
            </div>
          ) : (
            filteredTransactions.map((tx) => (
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
                      className="btn-icon-only btn-secondary"
                      onClick={() => handleStartEdit(tx)}
                      title="Edit Transaction"
                    >
                      <Edit2 size={16} />
                    </button>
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

      {/* Edit Modal Overlay */}
      {editingTransaction && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Transaction</h3>
              <button className="btn-icon-only" onClick={handleCloseEdit} style={{ border: 'none' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit}>
              {/* Type toggle */}
              <div className="btn-toggle-group">
                <button
                  type="button"
                  className={`btn-toggle ${editType === 'expense' ? 'active expense' : ''}`}
                  onClick={() => handleEditTypeChange('expense')}
                >
                  Expense
                </button>
                <button
                  type="button"
                  className={`btn-toggle ${editType === 'income' ? 'active income' : ''}`}
                  onClick={() => handleEditTypeChange('income')}
                >
                  Income
                </button>
              </div>

              {/* Title */}
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className={`input-control ${editErrors.title ? 'error' : ''}`}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                {editErrors.title && <div className="form-error-msg">{editErrors.title}</div>}
              </div>

              {/* Amount */}
              <div className="form-group">
                <label className="form-label">Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  className={`input-control ${editErrors.amount ? 'error' : ''}`}
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                />
                {editErrors.amount && <div className="form-error-msg">{editErrors.amount}</div>}
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className={`input-control ${editErrors.category ? 'error' : ''}`}
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                >
                  <option value="">Select Category</option>
                  {categories[editType].map((cat) => (
                    <option key={cat} value={cat}>
                      {categoryIcons[cat]} {cat}
                    </option>
                  ))}
                </select>
                {editErrors.category && <div className="form-error-msg">{editErrors.category}</div>}
              </div>

              {/* Date */}
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className={`input-control ${editErrors.date ? 'error' : ''}`}
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                />
                {editErrors.date && <div className="form-error-msg">{editErrors.date}</div>}
              </div>

              {/* Notes */}
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea
                  className="input-control"
                  style={{ height: '70px', resize: 'none' }}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleCloseEdit}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
