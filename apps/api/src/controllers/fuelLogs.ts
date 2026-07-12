import type { Request, Response } from "express";
import { createFuelLogSchema } from "../validators";
import * as fuelLogService from "../services/fuelLogs";
import { asyncHandler } from "../utils/asyncHandler";

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const logs = await fuelLogService.listFuelLogs();
  res.json(logs);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const input = createFuelLogSchema.parse(req.body);
  const log = await fuelLogService.createFuelLog(input);
  res.status(201).json(log);
});