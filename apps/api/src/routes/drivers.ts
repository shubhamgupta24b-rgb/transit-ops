import { Router } from "express";
import * as driverController from "../controllers/drivers";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const driverRoutes = Router();

driverRoutes.use(auth);
driverRoutes.get("/", driverController.list);
driverRoutes.get("/:id", driverController.getById);
driverRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  driverController.create,
);
driverRoutes.patch(
  "/:id",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER),
  driverController.update,
);