import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticate } from '../middleware';
import { getExpensesByUserId, addExpense, deleteExpense } from '../store';

const router = Router();

router.use(authenticate);

router.get('/', (req: Request, res: Response) => {
  const userId = (req as any).userId as string;
  res.json(getExpensesByUserId(userId));
});

router.post('/', (req: Request, res: Response) => {
  const userId = (req as any).userId as string;
  const { amount, category, date, description } = req.body;

  if (amount === undefined || !category || !date) {
    res.status(400).json({ error: 'Amount, category, and date are required' });
    return;
  }

  const parsedAmount = Number(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    res.status(400).json({ error: 'Amount must be a positive number' });
    return;
  }

  const expense = {
    id: uuidv4(),
    userId,
    amount: parsedAmount,
    category: String(category),
    date: String(date),
    description: description ? String(description) : '',
  };

  addExpense(expense);
  res.status(201).json(expense);
});

router.delete('/:id', (req: Request, res: Response) => {
  const userId = (req as any).userId as string;
  const deleted = deleteExpense(req.params.id, userId);
  if (!deleted) {
    res.status(404).json({ error: 'Expense not found' });
    return;
  }
  res.json({ message: 'Expense deleted' });
});

export default router;
