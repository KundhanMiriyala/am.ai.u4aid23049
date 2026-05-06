const { Log } = require("../../../logging_middleware/logger");

/**
 * 0/1 Knapsack Algorithm
 *
 * Given a list of vehicles (each with Duration and Impact),
 * and a mechanic-hours budget, selects the subset of vehicles
 * that maximizes total Impact without exceeding the budget.
 *
 * Time Complexity : O(n × budget)
 * Space Complexity: O(n × budget)
 *
 */
function knapsack(vehicles, budget) {
  const n = vehicles.length;

  // dp[i][w] = max impact achievable using first i vehicles within w hours
  const dp = Array.from({ length: n + 1 }, () =>
    new Array(budget + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    const { Duration, Impact } = vehicles[i - 1];
    for (let w = 0; w <= budget; w++) {
      // Option A: skip this vehicle
      dp[i][w] = dp[i - 1][w];
      // Option B: include this vehicle if it fits within remaining budget
      if (Duration <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - Duration] + Impact);
      }
    }
  }

  // Backtrack through dp table to find which vehicles were selected
  const selectedTasks = [];
  let remainingBudget = budget;
  for (let i = n; i > 0; i--) {
    if (dp[i][remainingBudget] !== dp[i - 1][remainingBudget]) {
      selectedTasks.push(vehicles[i - 1]);
      remainingBudget -= vehicles[i - 1].Duration;
    }
  }

  return {
    selectedTasks,
    totalImpact: dp[n][budget],
    totalDuration: selectedTasks.reduce((sum, v) => sum + v.Duration, 0),
  };
}

/**
 * Runs the knapsack scheduler for a single depot.
 */
async function scheduleForDepot(depot, vehicles) {
  Log(
    "backend",
    "info",
    "domain",
    `Scheduling Depot ${depot.ID} | Budget: ${depot.MechanicHours}h | Tasks available: ${vehicles.length}`
  ).catch(() => {});

  const result = knapsack(vehicles, depot.MechanicHours);

  Log(
    "backend",
    "info",
    "domain",
    `Depot ${depot.ID} done | Tasks selected: ${result.selectedTasks.length} | Impact: ${result.totalImpact} | Hours used: ${result.totalDuration}/${depot.MechanicHours}`
  ).catch(() => {});

  return {
    depotID: depot.ID,
    mechanicHoursBudget: depot.MechanicHours,
    hoursUsed: result.totalDuration,
    totalImpact: result.totalImpact,
    selectedTasks: result.selectedTasks,
  };
}

module.exports = { scheduleForDepot };