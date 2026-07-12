import { prisma } from "@transit-ops/db";
import { VehicleStatus } from "@transit-ops/shared/enums";
import type { z } from "zod";
import type { createVehicleSchema, updateVehicleSchema } from "../validators";
import { HttpError } from "../utils/httpError";

type CreateVehicleInput = z.infer<typeof createVehicleSchema>;
type UpdateVehicleInput = z.infer<typeof updateVehicleSchema>;

export async function listVehicles() {
  return prisma.vehicle.findMany({ orderBy: { registrationNumber: "asc" } });
}

export async function getVehicle(id: string) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) {
    throw new HttpError(404, "Vehicle not found");
  }
  return vehicle;
}

export async function createVehicle(input: CreateVehicleInput) {
  const duplicate = await prisma.vehicle.findUnique({
    where: { registrationNumber: input.registrationNumber },
  });
  if (duplicate) {
    throw new HttpError(409, "Registration number already exists");
  }

  return prisma.vehicle.create({ data: input });
}

export async function updateVehicle(id: string, input: UpdateVehicleInput) {
  const existing = await getVehicle(id);

  if (input.registrationNumber && input.registrationNumber !== existing.registrationNumber) {
    const duplicate = await prisma.vehicle.findUnique({
      where: { registrationNumber: input.registrationNumber },
    });
    if (duplicate) {
      throw new HttpError(409, "Registration number already exists");
    }
  }

  return prisma.vehicle.update({ where: { id }, data: input });
}

export async function deleteVehicle(id: string) {
  await getVehicle(id);

  const activeTrip = await prisma.trip.findFirst({
    where: {
      vehicleId: id,
      status: { in: ["SCHEDULED", "IN_PROGRESS"] },
    },
  });

  if (activeTrip) {
    throw new HttpError(409, "Vehicle has an active trip and cannot be retired");
  }

  return prisma.vehicle.update({
    where: { id },
    data: { status: VehicleStatus.RETIRED },
  });
}