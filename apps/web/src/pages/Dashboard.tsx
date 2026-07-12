import { useEffect, useState } from "react";
import { getReportSummary } from "../services/reports";

export function DashboardPage() {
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

  const cards = [
    { label: "Available Vehicles", value: summary.availableVehicles },
    { label: "Active Trips", value: summary.activeTrips },
    { label: "Pending Maintenance", value: summary.pendingMaintenance },
    { label: "Total Expenses", value: `₹${summary.totalExpenses.toLocaleString()}` },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-2 text-3xl font-semibold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}