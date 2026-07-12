import { prisma } from "@transit-ops/db";
import type { z } from "zod";
import type { createVehicleSchema, updateVehicleSchema } from "../validators";

type CreateVehicleInput = z.infer<typeof createVehicleSchema>;
type UpdateVehicleInput = z.infer<typeof updateVehicleSchema>;

export async function listVehicles() {
  return prisma.vehicle.findMany({ orderBy: { plateNumber: "asc" } });
}

export async function getVehicle(id: string) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) {
    throw new Error("Vehicle not found");
  }
  return vehicle;
}

export async function createVehicle(input: CreateVehicleInput) {
  return prisma.vehicle.create({ data: input });
}

export async function updateVehicle(id: string, input: UpdateVehicleInput) {
  await getVehicle(id);
  return prisma.vehicle.update({ where: { id }, data: input });
}