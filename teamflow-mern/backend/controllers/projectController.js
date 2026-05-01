const Project = require("../models/Project");
const Task = require("../models/Task");

const getProjectWithCounts = async (project) => {
  const totalTasks = await Task.countDocuments({ projectId: project._id });
  const completedTaskCount = await Task.countDocuments({ projectId: project._id, status: "done" });
  return {
    id: project._id,
    name: project.name,
    description: project.description,
    status: project.status,
    createdBy: project.createdBy,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    taskCount: totalTasks,
    completedTaskCount,
  };
};

const listProjects = async (_req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    const withCounts = await Promise.all(projects.map(getProjectWithCounts));
    res.json(withCounts);
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const createProject = async (req, res) => {
  try {
    const { name, description, status } = req.body;
    if (!name) {
      return res.status(400).json({ error: "ValidationError", message: "Project name is required" });
    }
    const project = await Project.create({
      name,
      description: description || null,
      status: status || "active",
      createdBy: req.user._id,
    });
    res.status(201).json(await getProjectWithCounts(project));
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: "NotFound", message: "Project not found" });
    }
    res.json(await getProjectWithCounts(project));
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const { name, description, status } = req.body;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description, status },
      { new: true, runValidators: true }
    );
    if (!project) {
      return res.status(404).json({ error: "NotFound", message: "Project not found" });
    }
    res.json(await getProjectWithCounts(project));
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ error: "NotFound", message: "Project not found" });
    }
    await Task.deleteMany({ projectId: req.params.id });
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

module.exports = { listProjects, createProject, getProject, updateProject, deleteProject };
