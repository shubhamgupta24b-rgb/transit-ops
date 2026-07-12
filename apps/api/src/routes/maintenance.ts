import { Router } from "express";
import * as maintenanceController from "../controllers/maintenance";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const maintenanceRoutes = Router();

maintenanceRoutes.use(auth);
maintenanceRoutes.get("/", maintenanceController.list);
maintenanceRoutes.get("/:id", maintenanceController.getById);
maintenanceRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  maintenanceController.create,
);
maintenanceRoutes.patch(
  "/:id",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  maintenanceController.update,
);