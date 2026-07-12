import type { Request, Response } from "express";
import { createVehicleSchema, updateVehicleSchema } from "../validators";
import * as vehicleService from "../services/vehicles";
import { asyncHandler } from "../utils/asyncHandler";
import { paramId } from "../utils/params";

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const vehicles = await vehicleService.listVehicles();
  res.json(vehicles);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const vehicle = await vehicleService.getVehicle(paramId(req));
  res.json(vehicle);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const input = createVehicleSchema.parse(req.body);
  const vehicle = await vehicleService.createVehicle(input);
  res.status(201).json(vehicle);
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const input = updateVehicleSchema.parse(req.body);
  const vehicle = await vehicleService.updateVehicle(paramId(req), input);
  res.json(vehicle);
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  const vehicle = await vehicleService.deleteVehicle(paramId(req));
  res.json(vehicle);
});