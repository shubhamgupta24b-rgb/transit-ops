import { useEffect, useState } from "react";
import type { Vehicle } from "@transit-ops/shared/types";
import { listVehicles } from "../services/vehicles";

export function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    listVehicles().then(setVehicles).catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Vehicles</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Plate</th>
              <th className="px-4 py-3">Make / Model</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Odometer</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="border-b border-slate-100">
                <td className="px-4 py-3">{vehicle.plateNumber}</td>
                <td className="px-4 py-3">
                  {vehicle.make} {vehicle.model} ({vehicle.year})
                </td>
                <td className="px-4 py-3">{vehicle.status}</td>
                <td className="px-4 py-3">{vehicle.odometer} km</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}