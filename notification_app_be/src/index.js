const express = require("express");
const { PORT } = require("./config/constants");
const { Log } = require("../../logging_middleware/logger");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();
app.use(express.json());

// Routes
app.use("/api/notifications", notificationRoutes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "notification-app-be" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// Start server
app.listen(PORT, () => {
  Log("backend", "info", "controller", `Campus Notifications service running on port ${PORT}`).catch(() => {});
  console.log(`[SERVER] Campus Notifications BE running on http://localhost:${PORT}`);
  console.log(`[SERVER] Endpoints:`);
  console.log(`         GET http://localhost:${PORT}/api/notifications`);
  console.log(`         GET http://localhost:${PORT}/api/notifications/priority?limit=10`);
});

module.exports = app;