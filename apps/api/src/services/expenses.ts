import { prisma } from "@transit-ops/db";
import type { z } from "zod";
import type { createExpenseSchema } from "../validators";

type CreateExpenseInput = z.infer<typeof createExpenseSchema>;

export async function listExpenses() {
  return prisma.expense.findMany({
    include: { vehicle: true, trip: true },
    orderBy: { incurredAt: "desc" },
  });
}

export async function createExpense(input: CreateExpenseInput) {
  if (input.vehicleId) {
    const vehicle = await prisma.vehicle.findUnique({ where: { id: input.vehicleId } });
    if (!vehicle) {
      throw new Error("Vehicle not found");
    }
  }

  if (input.tripId) {
    const trip = await prisma.trip.findUnique({ where: { id: input.tripId } });
    if (!trip) {
      throw new Error("Trip not found");
    }
  }

  return prisma.expense.create({ data: input });
}