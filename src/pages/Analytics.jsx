import React, { useMemo } from 'react';
import { useExpenses } from '../hooks/useExpenses';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from 'recharts';
import { TrendingUp, PieChart as PieIcon, BarChart2, Award, Percent, ChevronRight } from 'lucide-react';

// Custom theme palette matching our Swiss-minimalist design
const CHART_COLORS = [
  '#7C4DFF', // Vibrant Violet
  '#1A1A1A', // Deep Black
  '#8E8E93', // Slate Grey
  '#00B0FF', // Electric Blue
  '#FF3B30', // Vivid Red
  '#FF9500', // Warning Orange
  '#4CD964', // Green
  '#AF52DE', // Medium Purple
  '#FFCC00', // Yellow
  '#5856D6'  /* Dark Violet */
];

export default function Analytics() {
  const {
    transactions,
    totalIncome,
    totalExpense,
    categoryExpenses,
    monthlyData,
    balance
  } = useExpenses();

  // 1. Compute Savings Rate
  const savingsRate = useMemo(() => {
    if (totalIncome <= 0) return 0;
    const rate = ((totalIncome - totalExpense) / totalIncome) * 100;
    return Math.max(0, Number(rate.toFixed(1))); // Cap at 0% minimum if in deficit
  }, [totalIncome, totalExpense]);

  // 2. Average Expense Size
  const averageExpense = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    if (expenses.length === 0) return 0;
    const sum = expenses.reduce((acc, t) => acc + t.amount, 0);
    return Number((sum / expenses.length).toFixed(2));
  }, [transactions]);

  // 3. Most Expensive Category
  const topCategory = useMemo(() => {
    if (categoryExpenses.length === 0) return 'N/A';
    return categoryExpenses[0].name; // already sorted descending in useExpenses!
  }, [categoryExpenses]);

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  // Custom tooltips to maintain high visual aesthetic
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            backgroundColor: 'var(--bg-card-dark)',
            color: 'var(--text-light)',
            padding: '10px 14px',
            border: 'none',
            borderRadius: 'var(--border-radius-md)',
            boxShadow: 'var(--shadow-lg)',
            fontSize: '0.85rem'
          }}
        >
          {label && <p style={{ margin: '0 0 6px 0', fontWeight: 600, color: 'var(--text-white)' }}>{label}</p>}
          {payload.map((item, idx) => (
            <p key={idx} style={{ margin: 0, color: item.color || '#fff' }}>
              {item.name}: {formatCurrency(item.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Spending Analytics</h1>
          <p className="page-title-desc">Deep-dive visual breakdown of your financial behaviors.</p>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <h4>Savings Rate</h4>
          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <Percent size={18} style={{ color: 'var(--accent-violet)' }} />
            {savingsRate}%
          </p>
        </div>
        <div className="metric-card">
          <h4>Avg. Expense Size</h4>
          <p>{formatCurrency(averageExpense)}</p>
        </div>
        <div className="metric-card">
          <h4>Top Spending Area</h4>
          <p style={{ fontSize: '1rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {topCategory}
          </p>
        </div>
        <div className="metric-card">
          <h4>Activity Count</h4>
          <p>{transactions.length} Logs</p>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="analytics-grid">
        {/* Monthly Income vs Expense Chart (Full Width) */}
        <div className="panel analytics-full">
          <div className="panel-header">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart2 size={18} style={{ color: 'var(--accent-violet)' }} />
              Cash Flow: Income vs. Expenses
            </h3>
          </div>
          {monthlyData.length === 0 ? (
            <div className="empty-state" style={{ height: '300px' }}>
              No data available to render charts.
            </div>
          ) : (
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(26,26,26,0.04)" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '0.8rem', fill: 'var(--text-muted)' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '0.8rem', fill: 'var(--text-muted)' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36} iconType="circle" style={{ fontSize: '0.9rem' }} />
                  <Bar dataKey="income" name="Income" fill="var(--accent-violet)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" name="Expense" fill="var(--bg-card-dark)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Category Share Donut Chart */}
        <div className="panel">
          <div className="panel-header">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PieIcon size={18} style={{ color: 'var(--accent-violet)' }} />
              Expense Category Breakdown
            </h3>
          </div>
          {categoryExpenses.length === 0 ? (
            <div className="empty-state" style={{ height: '300px' }}>
              Log expense transactions to view category allocations.
            </div>
          ) : (
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryExpenses}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryExpenses.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Category breakdown legend table */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header">
            <h3>Distribution Ranking</h3>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', maxHeight: '300px' }}>
            {categoryExpenses.length === 0 ? (
              <div className="empty-state" style={{ padding: '20px 0' }}>
                No rankings available yet.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {categoryExpenses.map((cat, index) => (
                  <div
                    key={cat.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      borderRadius: 'var(--border-radius-md)',
                      backgroundColor: 'var(--bg-primary)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: CHART_COLORS[index % CHART_COLORS.length]
                        }}
                      />
                      <span style={{ fontSize: '0.85rem' }}>{cat.icon} {cat.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                        {formatCurrency(cat.value)}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {cat.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
