import { Router } from "express";
import * as fuelLogController from "../controllers/fuelLogs";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const fuelLogRoutes = Router();

fuelLogRoutes.use(auth);
fuelLogRoutes.get("/", fuelLogController.list);
fuelLogRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER, Role.ACCOUNTANT),
  fuelLogController.create,
);