const express = require("express");
const { getSchedule, getScheduleByDepot } = require("../controllers/scheduleController");

const router = express.Router();

// GET /api/schedule - for all
router.get("/", getSchedule);

// GET /api/schedule/:depotId -for specific depot
router.get("/:depotId", getScheduleByDepot);

module.exports = router;