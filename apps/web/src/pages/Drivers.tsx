import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { DriverStatus } from "@transit-ops/shared/enums";
import type { Driver } from "@transit-ops/shared/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import { Toast } from "@/components/ui/toast";
import { createDriverSchema } from "../validations";
import { createDriver, listDrivers, updateDriver } from "../services/driver.service";

type DriverFormValues = z.infer<typeof createDriverSchema>;

const driverStatuses: DriverStatus[] = [
  DriverStatus.AVAILABLE,
  DriverStatus.ON_TRIP,
  DriverStatus.OFF_DUTY,
  DriverStatus.SUSPENDED,
];

const emptyValues: DriverFormValues = {
  name: "",
  licenseNumber: "",
  licenseCategory: "",
  licenseExpiry: toDateInputValue(new Date()) as unknown as Date,
  contactNumber: "",
  safetyScore: 100,
  status: DriverStatus.AVAILABLE,
};

function statusTone(status: DriverStatus) {
  switch (status) {
    case DriverStatus.AVAILABLE:
      return "secondary";
    case DriverStatus.ON_TRIP:
      return "default";
    case DriverStatus.OFF_DUTY:
      return "outline";
    case DriverStatus.SUSPENDED:
      return "destructive";
    default:
      return "secondary";
  }
}

function driverStatusLabel(status: DriverStatus) {
  switch (status) {
    case DriverStatus.AVAILABLE:
      return "Available";
    case DriverStatus.ON_TRIP:
      return "On Trip";
    case DriverStatus.OFF_DUTY:
      return "Off Duty";
    case DriverStatus.SUSPENDED:
      return "Suspended";
    default:
      return status;
  }
}

function toDateInputValue(value: Date) {
  return value.toISOString().slice(0, 10);
}

export function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);
  const [toast, setToast] = useState<{ message: string; variant: "success" | "error" } | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DriverFormValues>({
    resolver: zodResolver(createDriverSchema),
    defaultValues: emptyValues,
  });

  async function loadDrivers() {
    setLoading(true);
    setPageError(null);
    try {
      const items = await listDrivers();
      setDrivers(items);
    } catch (error) {
      setPageError(error instanceof Error ? error.message : "Failed to load drivers");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDrivers();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function openCreate() {
    setEditingDriver(null);
    reset({
      ...emptyValues,
      licenseExpiry: toDateInputValue(new Date()) as unknown as Date,
    });
    setDialogOpen(true);
  }

  function openEdit(driver: Driver) {
    setEditingDriver(driver);
    reset({
      name: driver.name,
      licenseNumber: driver.licenseNumber,
      licenseCategory: driver.licenseCategory,
      licenseExpiry: toDateInputValue(new Date(driver.licenseExpiry)) as unknown as Date,
      contactNumber: driver.contactNumber,
      safetyScore: driver.safetyScore,
      status: driver.status,
    });
    setDialogOpen(true);
  }

  async function onSubmit(values: DriverFormValues) {
    setSaving(true);
    try {
      const payload = {
        ...values,
        licenseExpiry: new Date(values.licenseExpiry),
      };

      if (editingDriver) {
        await updateDriver(editingDriver.id, payload);
        setToast({ message: "Driver updated successfully", variant: "success" });
      } else {
        await createDriver(payload);
        setToast({ message: "Driver created successfully", variant: "success" });
      }
      setDialogOpen(false);
      setEditingDriver(null);
      reset({
        ...emptyValues,
        licenseExpiry: toDateInputValue(new Date()) as unknown as Date,
      });
      await loadDrivers();
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save driver",
        variant: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {toast ? (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast message={toast.message} variant={toast.variant} />
        </div>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-800 px-6 py-6 text-white shadow-lg">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">Driver Operations</p>
          <h1 className="text-3xl font-semibold">Drivers</h1>
          <p className="max-w-2xl text-sm text-emerald-100/80">
            Manage license details, safety scores, and availability for dispatch.
          </p>
        </div>
        <Button type="button" onClick={openCreate} className="bg-white text-emerald-950 hover:bg-emerald-50">
          Add Driver
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Driver Table</CardTitle>
          <CardDescription>Full CRUD for safety officers and administrators.</CardDescription>
        </CardHeader>
        <CardContent>
          {pageError ? <p className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{pageError}</p> : null}
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
              Loading drivers...
            </div>
          ) : drivers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center text-sm text-slate-500">
              No drivers found. Create the first one to get started.
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">License</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Expiry</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Safety Score</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {drivers.map((driver) => (
                    <tr key={driver.id} className="border-b border-slate-100 last:border-b-0">
                      <td className="px-4 py-3 font-medium text-slate-900">{driver.name}</td>
                      <td className="px-4 py-3">{driver.licenseNumber}</td>
                      <td className="px-4 py-3">{driver.licenseCategory}</td>
                      <td className="px-4 py-3">{new Date(driver.licenseExpiry).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{driver.contactNumber}</td>
                      <td className="px-4 py-3">{driver.safetyScore}</td>
                      <td className="px-4 py-3">
                        <Badge variant={statusTone(driver.status)}>{driverStatusLabel(driver.status)}</Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button type="button" variant="outline" size="sm" onClick={() => openEdit(driver)}>
                          Edit
                        </Button>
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
        title={editingDriver ? "Edit Driver" : "Add Driver"}
        description="Maintain licensing, safety, and availability data for dispatch planning."
      >
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} />
            {errors.name?.message ? <p className="text-xs text-rose-600">{errors.name.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input id="licenseNumber" {...register("licenseNumber")} />
            {errors.licenseNumber?.message ? <p className="text-xs text-rose-600">{errors.licenseNumber.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="licenseCategory">License Category</Label>
            <Input id="licenseCategory" {...register("licenseCategory")} />
            {errors.licenseCategory?.message ? <p className="text-xs text-rose-600">{errors.licenseCategory.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="licenseExpiry">License Expiry</Label>
            <Input id="licenseExpiry" type="date" {...register("licenseExpiry", { valueAsDate: true })} />
            {errors.licenseExpiry?.message ? <p className="text-xs text-rose-600">{errors.licenseExpiry.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactNumber">Contact Number</Label>
            <Input id="contactNumber" {...register("contactNumber")} />
            {errors.contactNumber?.message ? <p className="text-xs text-rose-600">{errors.contactNumber.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="safetyScore">Safety Score</Label>
            <Input id="safetyScore" type="number" min="0" step="1" {...register("safetyScore")} />
            {errors.safetyScore?.message ? <p className="text-xs text-rose-600">{errors.safetyScore.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              {...register("status")}
            >
              {driverStatuses.map((status) => (
                <option key={status} value={status}>
                  {driverStatusLabel(status)}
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
              {saving ? "Saving..." : editingDriver ? "Update Driver" : "Create Driver"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}