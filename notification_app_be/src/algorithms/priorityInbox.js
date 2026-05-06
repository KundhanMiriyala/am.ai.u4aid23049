const { NOTIFICATION_TYPE_WEIGHT } = require("../config/constants");
const { Log } = require("../../../logging_middleware/logger");

/**
 * Computes a priority score for a notification.
 *
 * Formula: (typeWeight × 10^12) + unix_timestamp_ms
 *
 * The large multiplier ensures type always outweighs recency.
 * Within the same type, newer notifications score higher.
 *
 * Priority order: Placement (3) > Result (2) > Event (1)
 */
function scoreNotification(notification) {
  const typeWeight = NOTIFICATION_TYPE_WEIGHT[notification.Type] ?? 1;
  const recencyMs = new Date(notification.Timestamp).getTime();
  return typeWeight * 1_000_000_000_000 + recencyMs;
}

/**
 * Returns top N notifications sorted by priority score (descending).
 * Pure sort-based approach — O(n log n), no external libraries.
 *
 * For real-time efficiency with continuous incoming notifications,
 * a min-heap of size N could maintain top-N in O(log N) per insert.
 */
async function getTopNByPriority(notifications, n = 10) {
  Log(
    "backend",
    "info",
    "domain",
    `Ranking ${notifications.length} notifications | Returning top ${n}`
  ).catch(() => {});

  if (!notifications.length) {
    Log("backend", "warn", "domain", "No notifications to rank - returning empty list").catch(() => {});
    return [];
  }

  const ranked = notifications
    .map((notif) => ({ ...notif, _score: scoreNotification(notif) }))
    .sort((a, b) => b._score - a._score)
    .slice(0, n)
    .map(({ _score, ...notif }) => notif); // strip internal score field

  Log(
    "backend",
    "info",
    "domain",
    `Top ${ranked.length} selected | #1 type: ${ranked[0]?.Type} | #1 message: ${ranked[0]?.Message}`
  ).catch(() => {});

  return ranked;
}

module.exports = { getTopNByPriority, scoreNotification };