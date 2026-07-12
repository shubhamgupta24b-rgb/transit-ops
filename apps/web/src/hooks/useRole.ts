import { Role } from "@transit-ops/shared/enums";
import { useAuth } from "./useAuth";

export function useRole() {
  const { user } = useAuth();

  const hasRole = (...roles: Role[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return {
    role: user?.role,
    isAdmin: user?.role === Role.ADMIN,
    isFleetManager: user?.role === Role.FLEET_MANAGER,
    isSafetyOfficer: user?.role === Role.SAFETY_OFFICER,
    isDispatcher: user?.role === Role.DISPATCHER,
    isFinancialAnalyst: user?.role === Role.FINANCIAL_ANALYST,
    isAccountant: user?.role === Role.ACCOUNTANT,
    hasRole,
  };
}