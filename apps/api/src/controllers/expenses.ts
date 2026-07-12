import type { Request, Response } from "express";
import { createExpenseSchema } from "../validators";
import * as expenseService from "../services/expenses";
import { asyncHandler } from "../utils/asyncHandler";

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const expenses = await expenseService.listExpenses();
  res.json(expenses);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const input = createExpenseSchema.parse(req.body);
  const expense = await expenseService.createExpense(input);
  res.status(201).json(expense);
});