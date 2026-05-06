const express = require("express");
const {
  getAllNotifications,
  getPriorityInbox,
} = require("../controllers/notificationController");

const router = express.Router();

// GET /api/notifications/priority?limit=10  — must be BEFORE /:id routes
router.get("/priority", getPriorityInbox);

// GET /api/notifications
router.get("/", getAllNotifications);

module.exports = router;