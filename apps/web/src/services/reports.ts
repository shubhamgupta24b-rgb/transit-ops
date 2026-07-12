import { apiFetch } from "./api";

interface ReportSummary {
  availableVehicles: number;
  activeTrips: number;
  pendingMaintenance: number;
  totalExpenses: number;
}

export function getReportSummary() {
  return apiFetch<ReportSummary>("/reports/summary");
}