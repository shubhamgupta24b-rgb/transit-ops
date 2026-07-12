import { prisma } from "@transit-ops/db";
import { MaintenanceStatus, VehicleStatus } from "@transit-ops/shared/enums";
import type { z } from "zod";
import type { createMaintenanceSchema, updateMaintenanceSchema } from "../validators";

type CreateMaintenanceInput = z.infer<typeof createMaintenanceSchema>;
type UpdateMaintenanceInput = z.infer<typeof updateMaintenanceSchema>;

export async function listMaintenance() {
  return prisma.maintenance.findMany({
    include: { vehicle: true },
    orderBy: { scheduledDate: "desc" },
  });
}

export async function getMaintenance(id: string) {
  const record = await prisma.maintenance.findUnique({
    where: { id },
    include: { vehicle: true },
  });
  if (!record) {
    throw new Error("Maintenance record not found");
  }
  return record;
}

export async function createMaintenance(input: CreateMaintenanceInput) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: input.vehicleId } });
  if (!vehicle) {
    throw new Error("Vehicle not found");
  }

  return prisma.$transaction(async (tx) => {
    const record = await tx.maintenance.create({ data: input });
    if (input.status !== MaintenanceStatus.CANCELLED) {
      await tx.vehicle.update({
        where: { id: input.vehicleId },
        data: { status: VehicleStatus.MAINTENANCE },
      });
    }
    return record;
  });
}

export async function updateMaintenance(id: string, input: UpdateMaintenanceInput) {
  const existing = await getMaintenance(id);

  return prisma.$transaction(async (tx) => {
    const record = await tx.maintenance.update({ where: { id }, data: input });

    if (input.status === MaintenanceStatus.COMPLETED || input.status === MaintenanceStatus.CANCELLED) {
      await tx.vehicle.update({
        where: { id: existing.vehicleId },
        data: { status: VehicleStatus.AVAILABLE },
      });
    }

    return record;
  });
}