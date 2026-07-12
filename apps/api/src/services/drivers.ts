import { prisma } from "@transit-ops/db";
import { DriverStatus } from "@transit-ops/shared/enums";
import type { z } from "zod";
import type { createDriverSchema, updateDriverSchema } from "../validators";
import { HttpError } from "../utils/httpError";

type CreateDriverInput = z.infer<typeof createDriverSchema>;
type UpdateDriverInput = z.infer<typeof updateDriverSchema>;

export async function listDrivers() {
  return prisma.driver.findMany({ orderBy: { name: "asc" } });
}

export async function getDriver(id: string) {
  const driver = await prisma.driver.findUnique({ where: { id } });
  if (!driver) {
    throw new HttpError(404, "Driver not found");
  }
  return driver;
}

export async function createDriver(input: CreateDriverInput) {
  const duplicate = await prisma.driver.findUnique({
    where: { licenseNumber: input.licenseNumber },
  });
  if (duplicate) {
    throw new HttpError(409, "License number already exists");
  }

  return prisma.driver.create({ data: input });
}

export async function updateDriver(id: string, input: UpdateDriverInput) {
  const existing = await getDriver(id);

  if (input.licenseNumber && input.licenseNumber !== existing.licenseNumber) {
    const duplicate = await prisma.driver.findUnique({
      where: { licenseNumber: input.licenseNumber },
    });
    if (duplicate) {
      throw new HttpError(409, "License number already exists");
    }
  }

  return prisma.driver.update({ where: { id }, data: input });
}