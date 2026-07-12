import { apiFetch } from "./api";
import type { FuelLog } from "@transit-ops/shared/types";

export function listFuelLogs() {
  return apiFetch<FuelLog[]>("/fuel-logs");
}