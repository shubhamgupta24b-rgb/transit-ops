import type { Request, Response } from "express";
import { createDriverSchema, updateDriverSchema } from "../validators";
import * as driverService from "../services/drivers";
import { asyncHandler } from "../utils/asyncHandler";
import { paramId } from "../utils/params";

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const drivers = await driverService.listDrivers();
  res.json(drivers);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const driver = await driverService.getDriver(paramId(req));
  res.json(driver);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const input = createDriverSchema.parse(req.body);
  const driver = await driverService.createDriver(input);
  res.status(201).json(driver);
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const input = updateDriverSchema.parse(req.body);
  const driver = await driverService.updateDriver(paramId(req), input);
  res.json(driver);
});