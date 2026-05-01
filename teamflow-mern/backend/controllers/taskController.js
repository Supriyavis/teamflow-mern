const Task = require("../models/Task");

const formatTask = async (task) => {
  await task.populate([
    { path: "projectId", select: "name description status createdBy createdAt updatedAt" },
    { path: "assigneeId", select: "name email role createdAt" },
  ]);
  return {
    id: task._id,
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    projectId: task.projectId?._id || task.projectId,
    assigneeId: task.assigneeId?._id || task.assigneeId,
    dueDate: task.dueDate,
    createdBy: task.createdBy,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    project: task.projectId
      ? {
          id: task.projectId._id,
          name: task.projectId.name,
          description: task.projectId.description,
          status: task.projectId.status,
          createdBy: task.projectId.createdBy,
          createdAt: task.projectId.createdAt,
          updatedAt: task.projectId.updatedAt,
          taskCount: 0,
          completedTaskCount: 0,
        }
      : null,
    assignee: task.assigneeId
      ? {
          id: task.assigneeId._id,
          name: task.assigneeId.name,
          email: task.assigneeId.email,
          role: task.assigneeId.role,
          createdAt: task.assigneeId.createdAt,
        }
      : null,
  };
};

const listTasks = async (req, res) => {
  try {
    const filter = {};
    if (req.query.projectId) filter.projectId = req.query.projectId;
    if (req.query.assigneeId) filter.assigneeId = req.query.assigneeId;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    const result = await Promise.all(tasks.map(formatTask));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, projectId, assigneeId, dueDate } = req.body;
    if (!title || !projectId) {
      return res.status(400).json({ error: "ValidationError", message: "Title and projectId are required" });
    }
    const task = await Task.create({
      title,
      description: description || null,
      status: status || "todo",
      priority: priority || "medium",
      projectId,
      assigneeId: assigneeId || null,
      dueDate: dueDate ? new Date(dueDate) : null,
      createdBy: req.user._id,
    });
    res.status(201).json(await formatTask(task));
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "NotFound", message: "Task not found" });
    }
    res.json(await formatTask(task));
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "NotFound", message: "Task not found" });
    }

    if (req.user.role !== "admin") {
      const isAssignee = task.assigneeId && task.assigneeId.toString() === req.user._id.toString();
      if (!isAssignee) {
        return res.status(403).json({ error: "Forbidden", message: "You can only update your own tasks" });
      }
      const allowedFields = ["status"];
      const requestedFields = Object.keys(req.body);
      const hasDisallowed = requestedFields.some((f) => !allowedFields.includes(f));
      if (hasDisallowed) {
        return res.status(403).json({ error: "Forbidden", message: "Members can only update task status" });
      }
    }

    const updates = {};
    if (req.body.title !== undefined) updates.title = req.body.title;
    if (req.body.description !== undefined) updates.description = req.body.description;
    if (req.body.status !== undefined) updates.status = req.body.status;
    if (req.body.priority !== undefined) updates.priority = req.body.priority;
    if (req.body.projectId !== undefined) updates.projectId = req.body.projectId;
    if ("assigneeId" in req.body) updates.assigneeId = req.body.assigneeId;
    if ("dueDate" in req.body) updates.dueDate = req.body.dueDate ? new Date(req.body.dueDate) : null;

    const updated = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    res.json(await formatTask(updated));
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "NotFound", message: "Task not found" });
    }
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

module.exports = { listTasks, createTask, getTask, updateTask, deleteTask };
