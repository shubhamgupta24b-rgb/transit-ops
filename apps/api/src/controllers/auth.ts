import type { Request, Response } from "express";
import type { Role } from "@transit-ops/shared/enums";
import { loginSchema } from "../validators";
import * as authService from "../services/auth";
import { signToken } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";

export const login = asyncHandler(async (req: Request, res: Response) => {
  const input = loginSchema.parse(req.body);
  const user = await authService.login(input.email, input.password);

  const token = signToken({
    userId: user.id,
    email: user.email,
    role: user.role as Role,
  });

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
});