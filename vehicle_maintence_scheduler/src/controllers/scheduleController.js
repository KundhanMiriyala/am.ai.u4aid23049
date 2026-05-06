const { fetchDepots } = require("../services/depotServices");
const { fetchVehicles } = require("../services/vehicleService");
const { scheduleForDepot } = require("../algorithms/knapsack");
const { Log } = require("../../../logging_middleware/logger");

/**
 * GET /api/schedule
 * Fetches depots & vehicles, runs knapsack for each depot,
 * returns optimized maintenance schedule.
 */
async function getSchedule(req, res) {
  Log("backend", "info", "controller", "GET /api/schedule - request received").catch(() => {});

  try {
    const [depots, vehicles] = await Promise.all([
      fetchDepots(),
      fetchVehicles(),
    ]);

    Log(
      "backend",
      "debug",
      "controller",
      `Data loaded | Depots: ${depots.length} | Vehicles: ${vehicles.length}`
    ).catch(() => {});

    const schedule = [];
    for (const depot of depots) {
      const result = await scheduleForDepot(depot, vehicles);
      schedule.push(result);
    }

    const totalImpact = schedule.reduce((sum, s) => sum + s.totalImpact, 0);

    Log(
      "backend",
      "info",
      "controller",
      `Schedule computed for ${schedule.length} depots | Combined impact: ${totalImpact}`
    ).catch(() => {});

    return res.status(200).json({
      success: true,
      totalDepots: schedule.length,
      combinedImpact: totalImpact,
      schedule,
    });
  } catch (err) {
    Log("backend", "error", "controller", `GET /api/schedule failed: ${err.message}`).catch(() => {});
    return res.status(500).json({ success: false, error: err.message });
  }
}

/**
 * GET /api/schedule/:depotId
 * Returns optimized schedule for a single depot.
 */
async function getScheduleByDepot(req, res) {
  const { depotId } = req.params;
  Log("backend", "info", "controller", `GET /api/schedule/${depotId} - request received`).catch(() => {});

  try {
    const [depots, vehicles] = await Promise.all([
      fetchDepots(),
      fetchVehicles(),
    ]);

    const depot = depots.find((d) => String(d.ID) === String(depotId));

    if (!depot) {
      Log("backend", "warn", "controller", `Depot ${depotId} not found`).catch(() => {});
      return res.status(404).json({ success: false, error: `Depot ${depotId} not found` });
    }

    const result = await scheduleForDepot(depot, vehicles);

    Log(
      "backend",
      "info",
      "controller",
      `Schedule for Depot ${depotId} returned | Impact: ${result.totalImpact}`
    ).catch(() => {});

    return res.status(200).json({ success: true, ...result });
  } catch (err) {
    Log("backend", "error", "controller", `GET /api/schedule/${depotId} failed: ${err.message}`).catch(() => {});
    return res.status(500).json({ success: false, error: err.message });
  }
}

module.exports = { getSchedule, getScheduleByDepot };