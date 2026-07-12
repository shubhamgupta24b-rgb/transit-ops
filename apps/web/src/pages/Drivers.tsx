import { useEffect, useState } from "react";
import type { Driver } from "@transit-ops/shared/types";
import { listDrivers } from "../services/drivers";

export function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    listDrivers().then(setDrivers).catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Drivers</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">License</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id} className="border-b border-slate-100">
                <td className="px-4 py-3">{driver.name}</td>
                <td className="px-4 py-3">{driver.licenseNumber}</td>
                <td className="px-4 py-3">{driver.phone}</td>
                <td className="px-4 py-3">{driver.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}