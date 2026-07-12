import { Router } from "express";
import * as driverController from "../controllers/drivers";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const driverRoutes = Router();

driverRoutes.use(auth);
driverRoutes.get("/", requireRoles(Role.ADMIN, Role.SAFETY_OFFICER, Role.DISPATCHER, Role.FINANCIAL_ANALYST, Role.ACCOUNTANT), driverController.list);
driverRoutes.get("/:id", requireRoles(Role.ADMIN, Role.SAFETY_OFFICER, Role.DISPATCHER, Role.FINANCIAL_ANALYST, Role.ACCOUNTANT), driverController.getById);
driverRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.SAFETY_OFFICER),
  driverController.create,
);
driverRoutes.patch(
  "/:id",
  requireRoles(Role.ADMIN, Role.SAFETY_OFFICER),
  driverController.update,
);