import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { VehicleStatus } from "@transit-ops/shared/enums";
import type { Vehicle } from "@transit-ops/shared/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Toast } from "@/components/ui/toast";
import { createVehicleSchema } from "../validations";
import {
  createVehicle,
  deleteVehicle,
  listVehicles,
  updateVehicle,
} from "../services/vehicle.service";

type VehicleFormValues = z.infer<typeof createVehicleSchema>;

const vehicleStatuses: VehicleStatus[] = [
  VehicleStatus.AVAILABLE,
  VehicleStatus.ON_TRIP,
  VehicleStatus.IN_SHOP,
  VehicleStatus.RETIRED,
];

const emptyValues: VehicleFormValues = {
  registrationNumber: "",
  model: "",
  type: "",
  maxCapacity: 0,
  odometer: 0,
  acquisitionCost: 0,
  region: "",
  status: VehicleStatus.AVAILABLE,
};

function statusTone(status: VehicleStatus) {
  switch (status) {
    case VehicleStatus.AVAILABLE:
      return "secondary";
    case VehicleStatus.ON_TRIP:
      return "default";
    case VehicleStatus.IN_SHOP:
      return "outline";
    case VehicleStatus.RETIRED:
      return "destructive";
    default:
      return "secondary";
  }
}

function vehicleStatusLabel(status: VehicleStatus) {
  switch (status) {
    case VehicleStatus.AVAILABLE:
      return "Available";
    case VehicleStatus.ON_TRIP:
      return "On Trip";
    case VehicleStatus.IN_SHOP:
      return "In Shop";
    case VehicleStatus.RETIRED:
      return "Retired";
    default:
      return status;
  }
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [toast, setToast] = useState<{ message: string; variant: "success" | "error" } | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    resolver: zodResolver(createVehicleSchema),
    defaultValues: emptyValues,
  });

  async function loadVehicles() {
    setLoading(true);
    setPageError(null);
    try {
      const items = await listVehicles();
      setVehicles(items);
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadVehicles();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function openCreate() {
    setEditingVehicle(null);
    reset(emptyValues);
    setDialogOpen(true);
  }

  function openEdit(vehicle: Vehicle) {
    setEditingVehicle(vehicle);
    reset({
      registrationNumber: vehicle.registrationNumber,
      model: vehicle.model,
      type: vehicle.type,
      maxCapacity: vehicle.maxCapacity,
      odometer: vehicle.odometer,
      acquisitionCost: vehicle.acquisitionCost,
      region: vehicle.region,
      status: vehicle.status,
    });
    setDialogOpen(true);
  }

  async function onSubmit(values: VehicleFormValues) {
    setSaving(true);
    try {
      if (editingVehicle) {
        await updateVehicle(editingVehicle.id, values);
        setToast({ message: "Vehicle updated successfully", variant: "success" });
      } else {
        await createVehicle(values);
        setToast({ message: "Vehicle created successfully", variant: "success" });
      }
      setDialogOpen(false);
      setEditingVehicle(null);
      reset(emptyValues);
      await loadVehicles();
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save vehicle",
        variant: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(vehicle: Vehicle) {
    const confirmed = window.confirm(`Retire ${vehicle.registrationNumber}?`);
    if (!confirmed) return;

    setDeletingId(vehicle.id);
    try {
      await deleteVehicle(vehicle.id);
      setToast({ message: "Vehicle retired successfully", variant: "success" });
      await loadVehicles();
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to retire vehicle",
        variant: "error",
      });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {toast ? (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast message={toast.message} variant={toast.variant} />
        </div>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 px-6 py-6 text-white shadow-lg">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Fleet Operations</p>
          <h1 className="text-3xl font-semibold">Vehicles</h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Manage registrations, capacity, operating region, and lifecycle status.
          </p>
        </div>
        <Button type="button" onClick={openCreate} className="bg-emerald-500 text-white hover:bg-emerald-400">
          Add Vehicle
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vehicle Table</CardTitle>
          <CardDescription>Full CRUD for fleet manager and administrators.</CardDescription>
        </CardHeader>
        <CardContent>
          {pageError ? <p className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{pageError}</p> : null}
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
              Loading vehicles...
            </div>
          ) : vehicles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500">
              No vehicles found. Create the first one to get started.
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Registration</th>
                    <th className="px-4 py-3">Model / Type</th>
                    <th className="px-4 py-3">Capacity</th>
                    <th className="px-4 py-3">Region</th>
                    <th className="px-4 py-3">Odometer</th>
                    <th className="px-4 py-3">Acquisition Cost</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {vehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="border-b border-slate-100 last:border-b-0">
                      <td className="px-4 py-3 font-medium text-slate-900">{vehicle.registrationNumber}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900">{vehicle.model}</div>
                        <div className="text-xs text-slate-500">{vehicle.type}</div>
                      </td>
                      <td className="px-4 py-3">{vehicle.maxCapacity}</td>
                      <td className="px-4 py-3">{vehicle.region}</td>
                      <td className="px-4 py-3">{vehicle.odometer.toLocaleString()} km</td>
                      <td className="px-4 py-3">{formatCurrency(vehicle.acquisitionCost)}</td>
                      <td className="px-4 py-3">
                        <Badge variant={statusTone(vehicle.status)}>{vehicleStatusLabel(vehicle.status)}</Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <Button type="button" variant="outline" size="sm" onClick={() => openEdit(vehicle)}>
                            Edit
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            disabled={deletingId === vehicle.id}
                            onClick={() => void handleDelete(vehicle)}
                          >
                            {deletingId === vehicle.id ? "Retiring..." : "Delete"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Modal
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={editingVehicle ? "Edit Vehicle" : "Add Vehicle"}
        description="Capture the current fleet record for dispatch and inventory control."
      >
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="registrationNumber">Registration Number</Label>
            <Input id="registrationNumber" {...register("registrationNumber")} />
            {errors.registrationNumber?.message ? <p className="text-xs text-rose-600">{errors.registrationNumber.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Input id="model" {...register("model")} />
            {errors.model?.message ? <p className="text-xs text-rose-600">{errors.model.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Input id="type" {...register("type")} />
            {errors.type?.message ? <p className="text-xs text-rose-600">{errors.type.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="maxCapacity">Max Capacity</Label>
            <Input id="maxCapacity" type="number" min="1" step="1" {...register("maxCapacity")} />
            {errors.maxCapacity?.message ? <p className="text-xs text-rose-600">{errors.maxCapacity.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="odometer">Odometer</Label>
            <Input id="odometer" type="number" min="0" step="0.1" {...register("odometer")} />
            {errors.odometer?.message ? <p className="text-xs text-rose-600">{errors.odometer.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="acquisitionCost">Acquisition Cost</Label>
            <Input id="acquisitionCost" type="number" min="0" step="0.01" {...register("acquisitionCost")} />
            {errors.acquisitionCost?.message ? <p className="text-xs text-rose-600">{errors.acquisitionCost.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="region">Region</Label>
            <Input id="region" {...register("region")} />
            {errors.region?.message ? <p className="text-xs text-rose-600">{errors.region.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              {...register("status")}
            >
              {vehicleStatuses.map((status) => (
                <option key={status} value={status}>
                  {vehicleStatusLabel(status)}
                </option>
              ))}
            </select>
            {errors.status?.message ? <p className="text-xs text-rose-600">{errors.status.message}</p> : null}
          </div>
          <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : editingVehicle ? "Update Vehicle" : "Create Vehicle"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}