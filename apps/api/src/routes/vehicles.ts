import { Router } from "express";
import * as vehicleController from "../controllers/vehicles";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const vehicleRoutes = Router();

vehicleRoutes.use(auth);
vehicleRoutes.get("/", requireRoles(Role.ADMIN, Role.FLEET_MANAGER, Role.DISPATCHER, Role.FINANCIAL_ANALYST, Role.ACCOUNTANT), vehicleController.list);
vehicleRoutes.get("/:id", requireRoles(Role.ADMIN, Role.FLEET_MANAGER, Role.DISPATCHER, Role.FINANCIAL_ANALYST, Role.ACCOUNTANT), vehicleController.getById);
vehicleRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  vehicleController.create,
);
vehicleRoutes.patch(
  "/:id",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  vehicleController.update,
);
vehicleRoutes.delete(
  "/:id",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  vehicleController.remove,
);