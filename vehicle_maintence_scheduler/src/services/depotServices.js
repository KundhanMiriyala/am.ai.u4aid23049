const { API, AUTH_HEADERS } = require("../config/constants");
const { Log } = require("../../../logging_middleware/logger");

/**
 * Fetches all depots from the evaluation API.
 * Each depot has an ID and MechanicHours (daily budget).
 */
async function fetchDepots() {
  Log("backend", "info", "domain", "Requesting depot list from evaluation API").catch(() => {});

  try {
    const response = await fetch(API.DEPOTS, {
      method: "GET",
      headers: AUTH_HEADERS,
    });

    if (!response.ok) {
      Log("backend", "error", "domain", `Depot API returned HTTP ${response.status}`).catch(() => {});
      throw new Error(`Depot API failed: ${response.status}`);
    }

    const data = await response.json();
    Log("backend", "info", "domain", `Fetched ${data.depots.length} depots successfully`).catch(() => {});
    return data.depots;
  } catch (err) {
    Log("backend", "fatal", "domain", `Depot fetch failed: ${err.message}`).catch(() => {});
    throw err;
  }
}

module.exports = { fetchDepots };