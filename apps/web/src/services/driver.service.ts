import type { Driver } from "@transit-ops/shared/types";
import { apiFetch } from "./api";

export function listDrivers() {
	return apiFetch<Driver[]>("/drivers");
}

export function createDriver(input: Omit<Driver, "id" | "createdAt" | "updatedAt">) {
	return apiFetch<Driver>("/drivers", {
		method: "POST",
		body: JSON.stringify(input),
	});
}

export function updateDriver(
	id: string,
	input: Partial<Omit<Driver, "id" | "createdAt" | "updatedAt">>,
) {
	return apiFetch<Driver>(`/drivers/${id}`, {
		method: "PATCH",
		body: JSON.stringify(input),
	});
}