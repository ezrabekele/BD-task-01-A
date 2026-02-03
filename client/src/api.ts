const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data as T;
}

// --- types ---
export interface AuthResponse {
  token: string;
  user: { id: string; email: string };
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: string;
  date: string;
  description: string;
}

// --- auth ---
export function register(email: string, password: string): Promise<AuthResponse> {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function login(email: string, password: string): Promise<AuthResponse> {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

// --- expenses ---
export function getExpenses(): Promise<Expense[]> {
  return request('/expenses');
}

export function createExpense(payload: {
  amount: number;
  category: string;
  date: string;
  description: string;
}): Promise<Expense> {
  return request('/expenses', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function deleteExpense(id: string): Promise<{ message: string }> {
  return request(`/expenses/${id}`, { method: 'DELETE' });
}
