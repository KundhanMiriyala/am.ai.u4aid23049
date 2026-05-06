const { API, AUTH_HEADERS } = require("../config/constants");
const { Log } = require("../../../logging_middleware/logger");

/**
 * Fetches all notifications from the evaluation API.
 */
async function fetchNotifications() {
  Log("backend", "info", "domain", "Fetching notifications from evaluation API").catch(() => {});

  try {
    const response = await fetch(API.NOTIFICATIONS, {
      method: "GET",
      headers: AUTH_HEADERS,
    });

    if (!response.ok) {
      Log("backend", "error", "domain", `Notifications API returned HTTP ${response.status}`).catch(() => {});
      throw new Error(`Notifications API failed: ${response.status}`);
    }

    const data = await response.json();
    Log("backend", "info", "domain", `Fetched ${data.notifications.length} notifications`).catch(() => {});
    return data.notifications;
  } catch (err) {
    Log("backend", "fatal", "domain", `Notification fetch failed: ${err.message}`).catch(() => {});
    throw err;
  }
}

module.exports = { fetchNotifications };