import { prisma, type Prisma } from "@transit-ops/db";
import type { z } from "zod";
import type { createFuelLogSchema } from "../validators";

type CreateFuelLogInput = z.infer<typeof createFuelLogSchema>;

export async function listFuelLogs() {
  return prisma.fuelLog.findMany({
    include: { vehicle: true, driver: true },
    orderBy: { filledAt: "desc" },
  });
}

export async function createFuelLog(input: CreateFuelLogInput) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: input.vehicleId } });
  if (!vehicle) {
    throw new Error("Vehicle not found");
  }
  if (input.odometer < vehicle.odometer) {
    throw new Error("Odometer reading cannot be less than current vehicle odometer");
  }

  const totalCost = input.liters * input.costPerLiter;

  return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    const log = await tx.fuelLog.create({
      data: { ...input, totalCost },
    });
    await tx.vehicle.update({
      where: { id: input.vehicleId },
      data: { odometer: input.odometer },
    });
    return log;
  });
}