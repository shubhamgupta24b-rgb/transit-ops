import type { Request, Response } from "express";
import { createMaintenanceSchema, updateMaintenanceSchema } from "../validators";
import * as maintenanceService from "../services/maintenance";
import { asyncHandler } from "../utils/asyncHandler";
import { paramId } from "../utils/params";

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const records = await maintenanceService.listMaintenance();
  res.json(records);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const record = await maintenanceService.getMaintenance(paramId(req));
  res.json(record);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const input = createMaintenanceSchema.parse(req.body);
  const record = await maintenanceService.createMaintenance(input);
  res.status(201).json(record);
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const input = updateMaintenanceSchema.parse(req.body);
  const record = await maintenanceService.updateMaintenance(paramId(req), input);
  res.json(record);
});