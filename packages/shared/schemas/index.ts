import { z } from "zod";
import {
  DriverStatus,
  ExpenseCategory,
  MaintenanceStatus,
  Role,
  TripStatus,
  VehicleStatus,
} from "../enums";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const createVehicleSchema = z.object({
  registrationNumber: z.string().min(1),
  model: z.string().min(1),
  type: z.string().min(1),
  maxCapacity: z.coerce.number().int().positive(),
  odometer: z.coerce.number().nonnegative(),
  acquisitionCost: z.coerce.number().nonnegative(),
  region: z.string().min(1),
  status: z.nativeEnum(VehicleStatus),
});

export const updateVehicleSchema = createVehicleSchema.partial();

export const createDriverSchema = z.object({
  name: z.string().min(1),
  licenseNumber: z.string().min(1),
  licenseCategory: z.string().min(1),
  licenseExpiry: z.coerce.date(),
  contactNumber: z.string().min(1),
  safetyScore: z.coerce.number().int(),
  status: z.nativeEnum(DriverStatus),
});

export const updateDriverSchema = createDriverSchema.partial();

export const createTripSchema = z.object({
  vehicleId: z.string().uuid(),
  driverId: z.string().uuid(),
  origin: z.string().min(1),
  destination: z.string().min(1),
  scheduledStart: z.coerce.date(),
  scheduledEnd: z.coerce.date().optional(),
  status: z.nativeEnum(TripStatus).default(TripStatus.SCHEDULED),
});

export const updateTripSchema = createTripSchema.partial().extend({
  actualStart: z.coerce.date().optional(),
  actualEnd: z.coerce.date().optional(),
  distanceKm: z.number().nonnegative().optional(),
});

export const createMaintenanceSchema = z.object({
  vehicleId: z.string().uuid(),
  description: z.string().min(1),
  scheduledDate: z.coerce.date(),
  cost: z.number().nonnegative().default(0),
  status: z
    .nativeEnum(MaintenanceStatus)
    .default(MaintenanceStatus.SCHEDULED),
});

export const updateMaintenanceSchema = createMaintenanceSchema.partial().extend({
  completedDate: z.coerce.date().optional(),
});

export const createFuelLogSchema = z.object({
  vehicleId: z.string().uuid(),
  driverId: z.string().uuid().optional(),
  liters: z.number().positive(),
  costPerLiter: z.number().nonnegative(),
  odometer: z.number().nonnegative(),
  filledAt: z.coerce.date(),
});

export const createExpenseSchema = z.object({
  vehicleId: z.string().uuid().optional(),
  tripId: z.string().uuid().optional(),
  category: z.nativeEnum(ExpenseCategory),
  amount: z.number().positive(),
  description: z.string().min(1),
  incurredAt: z.coerce.date(),
});

export const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
  role: z.nativeEnum(Role),
});