import cors from "cors";
import express from "express";
import { errorHandler } from "./middleware/errorHandler";
import { authRoutes } from "./routes/auth";
import { driverRoutes } from "./routes/drivers";
import { expenseRoutes } from "./routes/expenses";
import { fuelLogRoutes } from "./routes/fuelLogs";
import { maintenanceRoutes } from "./routes/maintenance";
import { reportRoutes } from "./routes/reports";
import { tripRoutes } from "./routes/trips";
import { vehicleRoutes } from "./routes/vehicles";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/fuel-logs", fuelLogRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/reports", reportRoutes);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});