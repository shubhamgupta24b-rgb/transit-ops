import { useEffect, useState } from "react";
import type { Trip } from "@transit-ops/shared/types";
import { listTrips } from "../services/trips";

export function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    listTrips().then(setTrips).catch(() => undefined);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Trips</h1>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3">Route</th>
              <th className="px-4 py-3">Scheduled Start</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <tr key={trip.id} className="border-b border-slate-100">
                <td className="px-4 py-3">
                  {trip.origin} → {trip.destination}
                </td>
                <td className="px-4 py-3">
                  {new Date(trip.scheduledStart).toLocaleString()}
                </td>
                <td className="px-4 py-3">{trip.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}