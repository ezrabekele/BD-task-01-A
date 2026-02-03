export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: string;
  date: string;
  description: string;
}

export interface JwtPayload {
  userId: string;
}
