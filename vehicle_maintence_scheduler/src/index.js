const express = require("express");
const { PORT } = require("./config/constants");
const { Log } = require("../../logging_middleware/logger");
const scheduleRoutes = require("./routes/scheduleRoutes");

const app = express();
app.use(express.json());

// Routes
app.use("/api/schedule", scheduleRoutes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "vehicle-maintence-scheduler" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// Start server
app.listen(PORT, () => {
  Log("backend", "info", "controller", `Vehicle Maintenance Scheduler running on port ${PORT}`).catch(() => {});
  console.log(`[SERVER] Vehicle Maintenance Scheduler running on http://localhost:${PORT}`);
  console.log(`[SERVER] Endpoints:`);
  console.log(`         GET http://localhost:${PORT}/api/schedule`);
  console.log(`         GET http://localhost:${PORT}/api/schedule/:depotId`);
});

module.exports = app;