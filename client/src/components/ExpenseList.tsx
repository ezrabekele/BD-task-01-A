import React from 'react';
import { Expense, deleteExpense } from '../api';

const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f59e0b',
  Transport: '#3b82f6',
  Housing: '#8b5cf6',
  Utilities: '#10b981',
  Entertainment: '#ec4899',
  Healthcare: '#ef4444',
  Shopping: '#f97316',
  Other: '#6b7280',
};

interface Props {
  expenses: Expense[];
  onDeleted: (id: string) => void;
}

export default function ExpenseList({ expenses, onDeleted }: Props) {
  const handleDelete = async (id: string) => {
    try {
      await deleteExpense(id);
      onDeleted(id);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  if (expenses.length === 0) {
    return <p className="empty-state">No expenses yet. Add one above!</p>;
  }

  return (
    <div className="expense-list">
      <h2 className="list-heading">Recent Expenses</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th className="col-amount">Amount</th>
              <th className="col-actions"></th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.date}</td>
                <td>
                  <span
                    className="badge"
                    style={{ backgroundColor: CATEGORY_COLORS[expense.category] || '#6b7280' }}
                  >
                    {expense.category}
                  </span>
                </td>
                <td>{expense.description || '—'}</td>
                <td className="col-amount">${expense.amount.toFixed(2)}</td>
                <td className="col-actions">
                  <button className="btn-delete" onClick={() => handleDelete(expense.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
