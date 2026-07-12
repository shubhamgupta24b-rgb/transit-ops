import { useEffect, useState } from "react";
import type { Expense } from "@transit-ops/shared/types";
import { listExpenses } from "../services/expenses";

export function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    listExpenses().then(setExpenses).catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Expenses</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} className="border-b border-slate-100">
                <td className="px-4 py-3">{expense.description}</td>
                <td className="px-4 py-3">{expense.category}</td>
                <td className="px-4 py-3">₹{expense.amount}</td>
                <td className="px-4 py-3">
                  {new Date(expense.incurredAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}