import type {
  DriverStatus,
  ExpenseCategory,
  MaintenanceStatus,
  Role,
  TripStatus,
  VehicleStatus,
} from "../enums";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vehicle {
  id: string;
  registrationNumber: string;
  model: string;
  type: string;
  maxCapacity: number;
  acquisitionCost: number;
  region: string;
  status: VehicleStatus;
  odometer: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Driver {
  id: string;
  name: string;
  licenseNumber: string;
  licenseCategory: string;
  licenseExpiry: Date;
  contactNumber: string;
  safetyScore: number;
  status: DriverStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Trip {
  id: string;
  vehicleId: string;
  driverId: string;
  origin: string;
  destination: string;
  scheduledStart: Date;
  scheduledEnd: Date | null;
  actualStart: Date | null;
  actualEnd: Date | null;
  status: TripStatus;
  distanceKm: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Maintenance {
  id: string;
  vehicleId: string;
  description: string;
  scheduledDate: Date;
  completedDate: Date | null;
  cost: number;
  status: MaintenanceStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface FuelLog {
  id: string;
  vehicleId: string;
  driverId: string | null;
  liters: number;
  costPerLiter: number;
  totalCost: number;
  odometer: number;
  filledAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id: string;
  vehicleId: string | null;
  tripId: string | null;
  category: ExpenseCategory;
  amount: number;
  description: string;
  incurredAt: Date;
  createdAt: Date;
  updatedAt: Date;
}