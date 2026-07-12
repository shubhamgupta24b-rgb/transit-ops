-- Vehicle model migration
ALTER TABLE "Vehicle" RENAME COLUMN "plateNumber" TO "registrationNumber";
ALTER TABLE "Vehicle" ADD COLUMN "type" TEXT;
ALTER TABLE "Vehicle" ADD COLUMN "maxCapacity" INTEGER;
ALTER TABLE "Vehicle" ADD COLUMN "acquisitionCost" DOUBLE PRECISION;
ALTER TABLE "Vehicle" ADD COLUMN "region" TEXT;

UPDATE "Vehicle"
SET
  "type" = COALESCE("make", 'Unknown'),
  "maxCapacity" = COALESCE("capacity", 1),
  "acquisitionCost" = 0,
  "region" = 'Unknown';

CREATE TYPE "VehicleStatus_new" AS ENUM ('AVAILABLE', 'ON_TRIP', 'IN_SHOP', 'RETIRED');
ALTER TABLE "Vehicle" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Vehicle"
  ALTER COLUMN "status" TYPE "VehicleStatus_new"
  USING (
    CASE "status"::text
      WHEN 'AVAILABLE' THEN 'AVAILABLE'
      WHEN 'IN_USE' THEN 'ON_TRIP'
      WHEN 'MAINTENANCE' THEN 'IN_SHOP'
      WHEN 'OUT_OF_SERVICE' THEN 'RETIRED'
      ELSE 'AVAILABLE'
    END
  )::"VehicleStatus_new";
ALTER TABLE "Vehicle" ALTER COLUMN "status" SET DEFAULT 'AVAILABLE';
DROP TYPE "VehicleStatus";
ALTER TYPE "VehicleStatus_new" RENAME TO "VehicleStatus";

ALTER TABLE "Vehicle" ALTER COLUMN "type" SET NOT NULL;
ALTER TABLE "Vehicle" ALTER COLUMN "maxCapacity" SET NOT NULL;
ALTER TABLE "Vehicle" ALTER COLUMN "acquisitionCost" SET NOT NULL;
ALTER TABLE "Vehicle" ALTER COLUMN "region" SET NOT NULL;
ALTER TABLE "Vehicle" DROP COLUMN "make";
ALTER TABLE "Vehicle" DROP COLUMN "year";
ALTER TABLE "Vehicle" DROP COLUMN "capacity";

-- Driver model migration
ALTER TABLE "Driver" ADD COLUMN "licenseCategory" TEXT;
ALTER TABLE "Driver" ADD COLUMN "licenseExpiry" TIMESTAMP(3);
ALTER TABLE "Driver" ADD COLUMN "contactNumber" TEXT;
ALTER TABLE "Driver" ADD COLUMN "safetyScore" INTEGER;

UPDATE "Driver"
SET
  "licenseCategory" = 'Unknown',
  "licenseExpiry" = NOW() + INTERVAL '1 year',
  "contactNumber" = COALESCE("phone", ''),
  "safetyScore" = 100;

CREATE TYPE "DriverStatus_new" AS ENUM ('AVAILABLE', 'ON_TRIP', 'OFF_DUTY', 'SUSPENDED');
ALTER TABLE "Driver" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Driver"
  ALTER COLUMN "status" TYPE "DriverStatus_new"
  USING (
    CASE "status"::text
      WHEN 'ACTIVE' THEN 'AVAILABLE'
      WHEN 'INACTIVE' THEN 'OFF_DUTY'
      WHEN 'ON_LEAVE' THEN 'OFF_DUTY'
      WHEN 'SUSPENDED' THEN 'SUSPENDED'
      ELSE 'AVAILABLE'
    END
  )::"DriverStatus_new";
ALTER TABLE "Driver" ALTER COLUMN "status" SET DEFAULT 'AVAILABLE';
DROP TYPE "DriverStatus";
ALTER TYPE "DriverStatus_new" RENAME TO "DriverStatus";

ALTER TABLE "Driver" ALTER COLUMN "licenseCategory" SET NOT NULL;
ALTER TABLE "Driver" ALTER COLUMN "licenseExpiry" SET NOT NULL;
ALTER TABLE "Driver" ALTER COLUMN "contactNumber" SET NOT NULL;
ALTER TABLE "Driver" ALTER COLUMN "safetyScore" SET NOT NULL;
ALTER TABLE "Driver" DROP COLUMN "phone";

-- Role enum additions for the new RBAC matrix.
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'SAFETY_OFFICER';
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'FINANCIAL_ANALYST';