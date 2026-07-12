import { apiFetch } from "./api";
import type { Expense } from "@transit-ops/shared/types";

export function listExpenses() {
  return apiFetch<Expense[]>("/expenses");
}