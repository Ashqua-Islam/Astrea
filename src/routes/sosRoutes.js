const express = require("express");
const router = express.Router();

const {
  createSOS,
  getAllSOS,
  updateSOSStatus,
  getSOSStats,
} = require("../controllers/sosController");

// Create a new SOS
router.post("/", createSOS);

// Get all SOS requests
router.get("/", getAllSOS);

router.get("/stats", getSOSStats);

// Update SOS status
router.patch("/:id", updateSOSStatus);

module.exports = router;
