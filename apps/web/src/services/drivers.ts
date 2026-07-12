import { apiFetch } from "./api";
import type { Driver } from "@transit-ops/shared/types";

export function listDrivers() {
  return apiFetch<Driver[]>("/drivers");
}