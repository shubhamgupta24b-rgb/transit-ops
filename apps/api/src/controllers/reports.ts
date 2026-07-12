import type { Request, Response } from "express";
import * as reportService from "../services/reports";
import { asyncHandler } from "../utils/asyncHandler";

export const summary = asyncHandler(async (_req: Request, res: Response) => {
  const summary = await reportService.getSummary();
  res.json(summary);
});