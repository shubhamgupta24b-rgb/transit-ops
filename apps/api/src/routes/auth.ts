import { Router } from "express";
import * as authController from "../controllers/auth";

export const authRoutes = Router();

authRoutes.post("/login", authController.login);