import { prisma } from "@transit-ops/db";
import type { z } from "zod";
import type { createDriverSchema, updateDriverSchema } from "../validators";

type CreateDriverInput = z.infer<typeof createDriverSchema>;
type UpdateDriverInput = z.infer<typeof updateDriverSchema>;

export async function listDrivers() {
  return prisma.driver.findMany({ orderBy: { name: "asc" } });
}

export async function getDriver(id: string) {
  const driver = await prisma.driver.findUnique({ where: { id } });
  if (!driver) {
    throw new Error("Driver not found");
  }
  return driver;
}

export async function createDriver(input: CreateDriverInput) {
  return prisma.driver.create({ data: input });
}

export async function updateDriver(id: string, input: UpdateDriverInput) {
  await getDriver(id);
  return prisma.driver.update({ where: { id }, data: input });
}