import { User, Expense } from './types';

const users: User[] = [];
const expenses: Expense[] = [];

export function findUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function addUser(user: User): void {
  users.push(user);
}

export function getExpensesByUserId(userId: string): Expense[] {
  return expenses.filter((e) => e.userId === userId);
}

export function addExpense(expense: Expense): void {
  expenses.push(expense);
}

export function deleteExpense(id: string, userId: string): boolean {
  const idx = expenses.findIndex((e) => e.id === id && e.userId === userId);
  if (idx === -1) return false;
  expenses.splice(idx, 1);
  return true;
}
