import { apiFetch } from "./api";
import type { Trip } from "@transit-ops/shared/types";

export function listTrips() {
  return apiFetch<Trip[]>("/trips");
}