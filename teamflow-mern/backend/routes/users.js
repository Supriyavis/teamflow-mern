const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { requireAuth, requireAdmin } = require("../middleware/auth");

router.get("/", requireAuth, requireAdmin, async (_req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.json(
      users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
      }))
    );
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
});

module.exports = router;
