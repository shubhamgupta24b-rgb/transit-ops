import { useEffect, useState } from "react";
import type { FuelLog } from "@transit-ops/shared/types";
import { listFuelLogs } from "../services/fuelLogs";

export function FuelLogsPage() {
  const [logs, setLogs] = useState<FuelLog[]>([]);

  useEffect(() => {
    listFuelLogs().then(setLogs).catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Fuel Logs</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Filled At</th>
              <th className="px-4 py-3">Liters</th>
              <th className="px-4 py-3">Total Cost</th>
              <th className="px-4 py-3">Odometer</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-slate-100">
                <td className="px-4 py-3">
                  {new Date(log.filledAt).toLocaleString()}
                </td>
                <td className="px-4 py-3">{log.liters} L</td>
                <td className="px-4 py-3">₹{log.totalCost}</td>
                <td className="px-4 py-3">{log.odometer} km</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}