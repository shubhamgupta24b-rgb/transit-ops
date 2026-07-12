import type { Vehicle } from "@transit-ops/shared/types";
import { apiFetch } from "./api";

export function listVehicles() {
	return apiFetch<Vehicle[]>("/vehicles");
}

export function createVehicle(input: Omit<Vehicle, "id" | "createdAt" | "updatedAt">) {
	return apiFetch<Vehicle>("/vehicles", {
		method: "POST",
		body: JSON.stringify(input),
	});
}

export function updateVehicle(
	id: string,
	input: Partial<Omit<Vehicle, "id" | "createdAt" | "updatedAt">>,
) {
	return apiFetch<Vehicle>(`/vehicles/${id}`, {
		method: "PATCH",
		body: JSON.stringify(input),
	});
}

export function deleteVehicle(id: string) {
	return apiFetch<Vehicle>(`/vehicles/${id}`, {
		method: "DELETE",
	});
}