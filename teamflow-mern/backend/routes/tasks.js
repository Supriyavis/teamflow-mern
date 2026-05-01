const express = require("express");
const router = express.Router();
const {
  listTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { requireAuth, requireAdmin } = require("../middleware/auth");

router.get("/", requireAuth, listTasks);
router.post("/", requireAuth, requireAdmin, createTask);
router.get("/:id", requireAuth, getTask);
router.put("/:id", requireAuth, updateTask);
router.delete("/:id", requireAuth, requireAdmin, deleteTask);

module.exports = router;
