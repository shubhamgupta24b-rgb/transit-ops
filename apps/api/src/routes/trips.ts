import { Router } from "express";
import * as tripController from "../controllers/trips";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const tripRoutes = Router();

tripRoutes.use(auth);
tripRoutes.get("/", tripController.list);
tripRoutes.get("/:id", tripController.getById);
tripRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER, Role.DISPATCHER),
  tripController.create,
);
tripRoutes.patch(
  "/:id",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER, Role.DISPATCHER),
  tripController.update,
);