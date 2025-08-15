import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import telemetryRoutes from "./routes/telemetry.routes.js";
import commandRoutes from "./routes/command.routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_, res) => res.json({ ok: true, service: "greenhouse-backend" }));

app.use("/api/auth", authRoutes);
app.use("/api/telemetry", telemetryRoutes);
app.use("/api/command", commandRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on :${port}`));
