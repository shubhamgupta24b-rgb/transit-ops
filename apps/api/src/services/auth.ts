import { prisma } from "@transit-ops/db";
import { compare } from "bcryptjs";

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const valid = await compare(password, user.passwordHash);
  if (!valid) {
    throw new Error("Invalid credentials");
  }

  return user;
}