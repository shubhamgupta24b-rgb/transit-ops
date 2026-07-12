import { apiFetch } from "./api";
import type { Vehicle } from "@transit-ops/shared/types";

export function listVehicles() {
  return apiFetch<Vehicle[]>("/vehicles");
}