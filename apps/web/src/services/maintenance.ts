import { apiFetch } from "./api";
import type { Maintenance } from "@transit-ops/shared/types";

export function listMaintenance() {
  return apiFetch<Maintenance[]>("/maintenance");
}