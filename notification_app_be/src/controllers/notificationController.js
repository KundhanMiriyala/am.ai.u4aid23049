const { fetchNotifications } = require("../services/notificationService");
const { getTopNByPriority } = require("../algorithms/priorityInbox");
const { Log } = require("../../../logging_middleware/logger");

/**
 * GET /api/notifications
 * Returns all notifications from the evaluation API.
 */
async function getAllNotifications(req, res) {
  Log("backend", "info", "controller", "GET /api/notifications - request received").catch(() => {});

  try {
    const notifications = await fetchNotifications();

    Log("backend", "info", "controller", `Returning ${notifications.length} notifications`).catch(() => {});
    return res.status(200).json({
      success: true,
      total: notifications.length,
      notifications,
    });
  } catch (err) {
    Log("backend", "error", "controller", `GET /api/notifications failed: ${err.message}`).catch(() => {});
    return res.status(500).json({ success: false, error: err.message });
  }
}

/**
 * GET /api/notifications/priority?limit=10
 * Returns top N notifications ranked by type weight and recency.
 * Query param: limit (default: 10)
 */
async function getPriorityInbox(req, res) {
  const limit = parseInt(req.query.limit) || 10;
  Log("backend", "info", "controller", `GET /api/notifications/priority - limit: ${limit}`).catch(() => {});

  try {
    const notifications = await fetchNotifications();
    const topN = await getTopNByPriority(notifications, limit);

    Log(
      "backend",
      "info",
      "controller",
      `Priority inbox computed | Returned ${topN.length} notifications`
    ).catch(() => {});

    return res.status(200).json({
      success: true,
      limit,
      total: topN.length,
      priorityOrder: "Placement > Result > Event (then by recency)",
      notifications: topN,
    });
  } catch (err) {
    Log("backend", "error", "controller", `GET /api/notifications/priority failed: ${err.message}`).catch(() => {});
    return res.status(500).json({ success: false, error: err.message });
  }
}

module.exports = { getAllNotifications, getPriorityInbox };