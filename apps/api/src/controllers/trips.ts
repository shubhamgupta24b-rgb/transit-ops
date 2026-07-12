import type { Request, Response } from "express";
import { createTripSchema, updateTripSchema } from "../validators";
import * as tripService from "../services/trips";
import { asyncHandler } from "../utils/asyncHandler";
import { paramId } from "../utils/params";

export const list = asyncHandler(async (_req: Request, res: Response) => {
  const trips = await tripService.listTrips();
  res.json(trips);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const trip = await tripService.getTrip(paramId(req));
  res.json(trip);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const input = createTripSchema.parse(req.body);
  const trip = await tripService.createTrip(input);
  res.status(201).json(trip);
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const input = updateTripSchema.parse(req.body);
  const trip = await tripService.updateTrip(paramId(req), input);
  res.json(trip);
});