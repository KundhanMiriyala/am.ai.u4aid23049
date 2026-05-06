const { API, AUTH_HEADERS } = require("../config/constants");
const { Log } = require("../../../logging_middleware/logger");

/**
 * Fetches all vehicles/tasks from the evaluation API.
 * Each vehicle has TaskID, Duration (hours), and Impact (score).
 */
async function fetchVehicles() {
  Log("backend", "info", "domain", "Requesting vehicle task list from evaluation API").catch(() => {});

  try {
    const response = await fetch(API.VEHICLES, {
      method: "GET",
      headers: AUTH_HEADERS,
    });

    if (!response.ok) {
      Log("backend", "error", "domain", `Vehicles API returned HTTP ${response.status}`).catch(() => {});
      throw new Error(`Vehicles API failed: ${response.status}`);
    }

    const data = await response.json();
    Log("backend", "info", "domain", `Fetched ${data.vehicles.length} vehicle tasks successfully`).catch(() => {});
    return data.vehicles;
  } catch (err) {
    Log("backend", "fatal", "domain", `Vehicle fetch failed: ${err.message}`).catch(() => {});
    throw err;
  }
}

module.exports = { fetchVehicles };