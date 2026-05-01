const express = require("express");
const router = express.Router();
const { getDashboardStats, getProjectStats } = require("../controllers/statsController");
const { requireAuth } = require("../middleware/auth");

router.get("/dashboard", requireAuth, getDashboardStats);
router.get("/projects", requireAuth, getProjectStats);

module.exports = router;
