import { Router } from "express";
import * as expenseController from "../controllers/expenses";
import { auth } from "../middleware/auth";
import { requireRoles } from "../middleware/rbac";
import { Role } from "@transit-ops/shared/enums";

export const expenseRoutes = Router();

expenseRoutes.use(auth);
expenseRoutes.get("/", expenseController.list);
expenseRoutes.post(
  "/",
  requireRoles(Role.ADMIN, Role.FLEET_MANAGER, Role.ACCOUNTANT),
  expenseController.create,
);