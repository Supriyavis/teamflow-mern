const express = require("express");
const router = express.Router();
const {
  listProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const { requireAuth, requireAdmin } = require("../middleware/auth");

router.get("/", requireAuth, listProjects);
router.post("/", requireAuth, requireAdmin, createProject);
router.get("/:id", requireAuth, getProject);
router.put("/:id", requireAuth, requireAdmin, updateProject);
router.delete("/:id", requireAuth, requireAdmin, deleteProject);

module.exports = router;
