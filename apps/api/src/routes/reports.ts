import { Router } from "express";
import * as reportController from "../controllers/reports";
import { auth } from "../middleware/auth";

export const reportRoutes = Router();

reportRoutes.use(auth);
reportRoutes.get("/summary", reportController.summary);