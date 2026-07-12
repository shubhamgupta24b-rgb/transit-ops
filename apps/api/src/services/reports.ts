import { prisma } from "@transit-ops/db";
import { TripStatus, VehicleStatus } from "@transit-ops/shared/enums";

export async function getSummary() {
  const [vehicleCount, activeTrips, maintenanceCount, totalExpenses] = await Promise.all([
    prisma.vehicle.count({ where: { status: VehicleStatus.AVAILABLE } }),
    prisma.trip.count({ where: { status: TripStatus.IN_PROGRESS } }),
    prisma.maintenance.count({ where: { status: { not: "COMPLETED" } } }),
    prisma.expense.aggregate({ _sum: { amount: true } }),
  ]);

  return {
    availableVehicles: vehicleCount,
    activeTrips,
    pendingMaintenance: maintenanceCount,
    totalExpenses: totalExpenses._sum.amount ?? 0,
  };
}