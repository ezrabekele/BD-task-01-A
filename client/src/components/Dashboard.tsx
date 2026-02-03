import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { getExpenses, Expense } from '../api';
import AddExpenseForm from './AddExpenseForm';
import ExpenseList from './ExpenseList';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Expense Tracker</h1>
        <div className="header-right">
          <span className="user-email">{user?.email}</span>
          <button className="btn-logout" onClick={logout}>Log Out</button>
        </div>
      </header>

      <div className="summary-bar">
        <div className="summary-card">
          <span className="summary-label">Total Expenses</span>
          <span className="summary-value">${total.toFixed(2)}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Transactions</span>
          <span className="summary-value">{expenses.length}</span>
        </div>
      </div>

      <main className="dashboard-body">
        <AddExpenseForm onAdded={(exp) => setExpenses((prev) => [exp, ...prev])} />

        {loading ? (
          <p className="loading-msg">Loading expenses…</p>
        ) : error ? (
          <p className="error-msg">{error}</p>
        ) : (
          <ExpenseList
            expenses={expenses}
            onDeleted={(id) => setExpenses((prev) => prev.filter((e) => e.id !== id))}
          />
        )}
      </main>
    </div>
  );
}
