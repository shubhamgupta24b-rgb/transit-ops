import {
  PrismaClient,
} from "@prisma/client";
import { hash } from "bcryptjs";
import {
  DriverStatus,
  ExpenseCategory,
  MaintenanceStatus,
  Role,
  TripStatus,
  VehicleStatus,
} from "../../shared/enums/index.ts";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("password123", 10);

  const users = [
    {
      email: "admin@transitops.local",
      name: "Admin User",
      role: Role.ADMIN,
    },
    {
      email: "manager@transitops.local",
      name: "Fleet Manager",
      role: Role.FLEET_MANAGER,
    },
    {
      email: "dispatcher@transitops.local",
      name: "Dispatcher",
      role: Role.DISPATCHER,
    },
    {
      email: "accountant@transitops.local",
      name: "Accountant",
      role: Role.ACCOUNTANT,
    },
    {
      email: "safety.officer@transitops.local",
      name: "Safety Officer",
      role: Role.SAFETY_OFFICER,
    },
    {
      email: "financial.analyst@transitops.local",
      name: "Financial Analyst",
      role: Role.FINANCIAL_ANALYST,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: { ...user, passwordHash },
    });
  }

  const vehicles = [
    {
      registrationNumber: "MH-01-AB-1234",
      model: "Starbus",
      type: "Bus",
      maxCapacity: 40,
      odometer: 45000,
      acquisitionCost: 8500000,
      region: "West Zone",
      status: VehicleStatus.AVAILABLE,
    },
    {
      registrationNumber: "MH-02-CD-5678",
      model: "Viking",
      type: "Coach",
      maxCapacity: 35,
      odometer: 62000,
      acquisitionCost: 7800000,
      region: "North Zone",
      status: VehicleStatus.AVAILABLE,
    },
    {
      registrationNumber: "MH-03-EF-9012",
      model: "9400",
      type: "Premium Coach",
      maxCapacity: 45,
      odometer: 12000,
      acquisitionCost: 12500000,
      region: "South Zone",
      status: VehicleStatus.IN_SHOP,
    },
  ];

  for (const vehicle of vehicles) {
    await prisma.vehicle.upsert({
      where: { registrationNumber: vehicle.registrationNumber },
      update: {},
      create: vehicle,
    });
  }

  const drivers = [
    {
      name: "Rajesh Kumar",
      licenseNumber: "DL-2020-001234",
      licenseCategory: "Heavy Vehicle",
      licenseExpiry: new Date("2027-06-30T00:00:00.000Z"),
      contactNumber: "+91-9876543210",
      safetyScore: 97,
      status: DriverStatus.AVAILABLE,
    },
    {
      name: "Suresh Patel",
      licenseNumber: "DL-2019-005678",
      licenseCategory: "Heavy Vehicle",
      licenseExpiry: new Date("2026-11-30T00:00:00.000Z"),
      contactNumber: "+91-9876543211",
      safetyScore: 94,
      status: DriverStatus.AVAILABLE,
    },
    {
      name: "Amit Singh",
      licenseNumber: "DL-2021-009012",
      licenseCategory: "Medium Vehicle",
      licenseExpiry: new Date("2026-09-30T00:00:00.000Z"),
      contactNumber: "+91-9876543212",
      safetyScore: 88,
      status: DriverStatus.OFF_DUTY,
    },
  ];

  for (const driver of drivers) {
    await prisma.driver.upsert({
      where: { licenseNumber: driver.licenseNumber },
      update: {},
      create: driver,
    });
  }

  const [primaryVehicle, _secondaryVehicle, maintenanceVehicle] = await prisma.vehicle.findMany({
    orderBy: { registrationNumber: "asc" },
    take: 3,
  });

  const [primaryDriver] = await prisma.driver.findMany({
    orderBy: { licenseNumber: "asc" },
    take: 1,
  });

  if (primaryVehicle && primaryDriver) {
    const existingTrip = await prisma.trip.findFirst({
      where: {
        origin: "Central Depot",
        destination: "City Airport",
      },
    });

    if (!existingTrip) {
      const trip = await prisma.trip.create({
        data: {
          vehicleId: primaryVehicle.id,
          driverId: primaryDriver.id,
          origin: "Central Depot",
          destination: "City Airport",
          scheduledStart: new Date("2026-07-12T08:00:00.000Z"),
          scheduledEnd: new Date("2026-07-12T10:30:00.000Z"),
          actualStart: new Date("2026-07-12T08:05:00.000Z"),
          actualEnd: new Date("2026-07-12T10:18:00.000Z"),
          distanceKm: 42.5,
          status: TripStatus.COMPLETED,
        },
      });

      await prisma.vehicle.update({
        where: { id: primaryVehicle.id },
        data: { status: VehicleStatus.AVAILABLE },
      });

      await prisma.expense.create({
        data: {
          tripId: trip.id,
          vehicleId: primaryVehicle.id,
          category: ExpenseCategory.TOLLS,
          amount: 380,
          description: "Airport route tolls",
          incurredAt: new Date("2026-07-12T10:00:00.000Z"),
        },
      });

      await prisma.fuelLog.create({
        data: {
          vehicleId: primaryVehicle.id,
          driverId: primaryDriver.id,
          liters: 62,
          costPerLiter: 104,
          totalCost: 6448,
          odometer: primaryVehicle.odometer + 42.5,
          filledAt: new Date("2026-07-12T11:00:00.000Z"),
        },
      });
    }
  }

  if (maintenanceVehicle) {
    const existingMaintenance = await prisma.maintenance.findFirst({
      where: {
        vehicleId: maintenanceVehicle.id,
        description: "Quarterly safety inspection",
      },
    });

    if (!existingMaintenance) {
      await prisma.maintenance.create({
        data: {
          vehicleId: maintenanceVehicle.id,
          description: "Quarterly safety inspection",
          scheduledDate: new Date("2026-07-14T09:00:00.000Z"),
          completedDate: new Date("2026-07-14T13:30:00.000Z"),
          cost: 12800,
          status: MaintenanceStatus.COMPLETED,
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });