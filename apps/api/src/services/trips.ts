import { prisma, type Prisma } from "@transit-ops/db";
import { DriverStatus, TripStatus, VehicleStatus } from "@transit-ops/shared/enums";
import type { z } from "zod";
import type { createTripSchema, updateTripSchema } from "../validators";

type CreateTripInput = z.infer<typeof createTripSchema>;
type UpdateTripInput = z.infer<typeof updateTripSchema>;

export async function listTrips() {
  return prisma.trip.findMany({
    include: { vehicle: true, driver: true },
    orderBy: { scheduledStart: "desc" },
  });
}

export async function getTrip(id: string) {
  const trip = await prisma.trip.findUnique({
    where: { id },
    include: { vehicle: true, driver: true },
  });
  if (!trip) {
    throw new Error("Trip not found");
  }
  return trip;
}

export async function createTrip(input: CreateTripInput) {
  const vehicle = await prisma.vehicle.findUnique({ where: { id: input.vehicleId } });
  if (!vehicle) {
    throw new Error("Vehicle not found");
  }
  if (vehicle.status !== VehicleStatus.AVAILABLE) {
    throw new Error("Vehicle is not available for assignment");
  }

  const driver = await prisma.driver.findUnique({ where: { id: input.driverId } });
  if (!driver) {
    throw new Error("Driver not found");
  }
  if (driver.status !== DriverStatus.ACTIVE) {
    throw new Error("Driver is not active");
  }

  const activeTrip = await prisma.trip.findFirst({
    where: {
      OR: [
        { vehicleId: input.vehicleId, status: { in: [TripStatus.SCHEDULED, TripStatus.IN_PROGRESS] } },
        { driverId: input.driverId, status: { in: [TripStatus.SCHEDULED, TripStatus.IN_PROGRESS] } },
      ],
    },
  });
  if (activeTrip) {
    throw new Error("Vehicle or driver already has an active trip");
  }

  return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    const trip = await tx.trip.create({ data: input });
    await tx.vehicle.update({
      where: { id: input.vehicleId },
      data: { status: VehicleStatus.IN_USE },
    });
    return trip;
  });
}

export async function updateTrip(id: string, input: UpdateTripInput) {
  const existing = await getTrip(id);

  if (input.vehicleId && input.vehicleId !== existing.vehicleId) {
    throw new Error("Trip vehicle cannot be changed");
  }

  if (input.driverId && input.driverId !== existing.driverId) {
    throw new Error("Trip driver cannot be changed");
  }

  if (input.status === TripStatus.COMPLETED || input.status === TripStatus.CANCELLED) {
    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const trip = await tx.trip.update({ where: { id }, data: input });
      await tx.vehicle.update({
        where: { id: existing.vehicleId },
        data: { status: VehicleStatus.AVAILABLE },
      });
      return trip;
    });
  }

  return prisma.trip.update({ where: { id }, data: input });
}