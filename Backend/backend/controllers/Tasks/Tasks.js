const Task = require("../../models/Task");

const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      template,
      moderationTarget,
      reward,
      quantity,
      topics,
      votingRules,
      examples,
      minSubredditMembers,
      autoPipeline,
    } = req.body;

    if (!title || !description || !category || !template) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    if (category === "moderation" && !moderationTarget) {
      return res.status(400).json({
        message: "Moderation target is required",
      });
    }

    const task = await Task.create({
      title,
      description,
      category,
      template,
      moderationTarget: category === "moderation" ? moderationTarget : null,
      reward,
      quantity,
      topics,
      votingRules,
      examples,
      minSubredditMembers,
      autoPipeline,
      createdBy: req.user.id, // admin id
    });

    return res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    console.error("Create task error:", error);
    return res.status(500).json({
      message: "Something went wrong while creating task",
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const { category, template, status, page = 1, limit = 10 } = req.query;

    const role = req.user.role;
    const query = {};

    if (role !== "admin") {
      query.status = "active";
    } else if (status) {
      query.status = status;
    }

    if (category) query.category = category;
    if (template) query.template = template;

    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      Task.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .select("-__v"),
      Task.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      data: tasks,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).select("-__v");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Prevent users from viewing inactive tasks
    if (req.user.role !== "admin" && task.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this task",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch task",
    });
  }
};

const pauseTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndUpdate(
      id,
      { status: "paused" },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task paused successfully",
      data: task,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to pause task",
    });
  }
};

const activateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndUpdate(
      id,
      { status: "active" },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task activated successfully",
      data: task,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to activate task",
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      "title",
      "description",
      "reward",
      "quantity",
      "template",
      "category",
      "moderationTarget",
      "votingRules",
      "autoPipeline",
      "minSubredditMembers",
      "examples",
      "topics",
      "expiry",
    ];

    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const task = await Task.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndUpdate(
      id,
      { status: "deleted", deletedAt: new Date() },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  pauseTask,
  activateTask,
  updateTask,
  deleteTask
};
