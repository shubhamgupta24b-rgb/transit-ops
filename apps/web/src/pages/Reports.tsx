import { useEffect, useState } from "react";
import { getReportSummary } from "../services/reports";

export function ReportsPage() {
  const [summary, setSummary] = useState({
    availableVehicles: 0,
    activeTrips: 0,
    pendingMaintenance: 0,
    totalExpenses: 0,
  });

  useEffect(() => {
    getReportSummary()
      .then(setSummary)
      .catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Reports</h1>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">Available Vehicles</dt>
            <dd className="text-2xl font-semibold">{summary.availableVehicles}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Active Trips</dt>
            <dd className="text-2xl font-semibold">{summary.activeTrips}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Pending Maintenance</dt>
            <dd className="text-2xl font-semibold">{summary.pendingMaintenance}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Total Expenses</dt>
            <dd className="text-2xl font-semibold">
              ₹{summary.totalExpenses.toLocaleString()}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}