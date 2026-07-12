import { useEffect, useState } from "react";
import type { Maintenance } from "@transit-ops/shared/types";
import { listMaintenance } from "../services/maintenance";

export function MaintenancePage() {
  const [records, setRecords] = useState<Maintenance[]>([]);

  useEffect(() => {
    listMaintenance().then(setRecords).catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Maintenance</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Scheduled</th>
              <th className="px-4 py-3">Cost</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-100">
                <td className="px-4 py-3">{record.description}</td>
                <td className="px-4 py-3">
                  {new Date(record.scheduledDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">₹{record.cost}</td>
                <td className="px-4 py-3">{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}