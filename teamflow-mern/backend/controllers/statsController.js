const Task = require("../models/Task");
const Project = require("../models/Project");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [totalTasks, completedTasks, overdueTasks, totalProjects, activeProjects, totalMembers, myTasks, myCompletedTasks] =
      await Promise.all([
        Task.countDocuments({}),
        Task.countDocuments({ status: "done" }),
        Task.countDocuments({ status: "overdue" }),
        Project.countDocuments({}),
        Project.countDocuments({ status: "active" }),
        User.countDocuments({}),
        Task.countDocuments({ assigneeId: userId }),
        Task.countDocuments({ assigneeId: userId, status: "done" }),
      ]);

    const pendingTasks = totalTasks - completedTasks - overdueTasks;

    const recentTasks = await Task.find({})
      .sort({ updatedAt: -1 })
      .limit(5)
      .populate("projectId", "name status description createdAt updatedAt createdBy")
      .populate("assigneeId", "name email role createdAt");

    const recentActivity = recentTasks.map((task) => ({
      id: task._id,
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      projectId: task.projectId?._id,
      assigneeId: task.assigneeId?._id,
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
    }));

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
      totalProjects,
      activeProjects,
      totalMembers,
      myTasks,
      myCompletedTasks,
      recentActivity,
    });
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

const getProjectStats = async (_req, res) => {
  try {
    const projects = await Project.find({});

    const stats = await Promise.all(
      projects.map(async (project) => {
        const [totalTasks, completedTasks, inProgressTasks, overdueTasks] = await Promise.all([
          Task.countDocuments({ projectId: project._id }),
          Task.countDocuments({ projectId: project._id, status: "done" }),
          Task.countDocuments({ projectId: project._id, status: "in_progress" }),
          Task.countDocuments({ projectId: project._id, status: "overdue" }),
        ]);
        return {
          projectId: project._id,
          projectName: project.name,
          totalTasks,
          completedTasks,
          inProgressTasks,
          overdueTasks,
        };
      })
    );

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: "InternalServerError", message: err.message });
  }
};

module.exports = { getDashboardStats, getProjectStats };
