import { PrismaClient, DriverStatus, Role, VehicleStatus } from "@prisma/client";
import { hash } from "bcryptjs";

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
      plateNumber: "MH-01-AB-1234",
      make: "Tata",
      model: "Starbus",
      year: 2022,
      capacity: 40,
      status: VehicleStatus.AVAILABLE,
      odometer: 45000,
    },
    {
      plateNumber: "MH-02-CD-5678",
      make: "Ashok Leyland",
      model: "Viking",
      year: 2021,
      capacity: 35,
      status: VehicleStatus.AVAILABLE,
      odometer: 62000,
    },
    {
      plateNumber: "MH-03-EF-9012",
      make: "Volvo",
      model: "9400",
      year: 2023,
      capacity: 45,
      status: VehicleStatus.MAINTENANCE,
      odometer: 12000,
    },
  ];

  for (const vehicle of vehicles) {
    await prisma.vehicle.upsert({
      where: { plateNumber: vehicle.plateNumber },
      update: {},
      create: vehicle,
    });
  }

  const drivers = [
    {
      name: "Rajesh Kumar",
      licenseNumber: "DL-2020-001234",
      phone: "+91-9876543210",
      status: DriverStatus.ACTIVE,
    },
    {
      name: "Suresh Patel",
      licenseNumber: "DL-2019-005678",
      phone: "+91-9876543211",
      status: DriverStatus.ACTIVE,
    },
    {
      name: "Amit Singh",
      licenseNumber: "DL-2021-009012",
      phone: "+91-9876543212",
      status: DriverStatus.ON_LEAVE,
    },
  ];

  for (const driver of drivers) {
    await prisma.driver.upsert({
      where: { licenseNumber: driver.licenseNumber },
      update: {},
      create: driver,
    });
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