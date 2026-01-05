const Task = require("../../models/Task");
const TaskSubmission = require("../../models/TaskSubmission");

const submitPostCreationTask = async (req, res) => {
  try {
    const userId = req.user.id;

    const { taskId, subreddit, topic, title, content, proofUrl } = req.body;

    if (!taskId || !subreddit || !topic || !title || !content || !proofUrl) {
      return res.status(400).json({
        success: false,
        message: "All fields including proof screenshot are required",
      });
    }

    const task = await Task.findById(taskId);

    if (!task || task.category !== "post_creation") {
      return res.status(404).json({
        success: false,
        message: "Invalid post creation task",
      });
    }

    const alreadyExists = await TaskSubmission.findOne({ taskId, userId });

    if (alreadyExists) {
      return res.status(400).json({
        success: false,
        message: "You have already submitted this task",
      });
    }

    const submission = await TaskSubmission.create({
      taskId,
      userId,
      subreddit,
      topic,
      title,
      content,
      proofUrl,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Post submitted successfully for review",
      data: submission,
    });
  } catch (error) {
    console.error("Post creation submission error:", error);

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate submission not allowed",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to submit post creation task",
    });
  }
};

const getAllSubmissions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const submissions = await TaskSubmission.find()
      .populate("userId", "name email")
      .populate("taskId", "title category reward")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await TaskSubmission.countDocuments();

    res.status(200).json({
      success: true,
      data: submissions,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Admin get submissions error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
    });
  }
};

module.exports = {
  submitPostCreationTask,
  getAllSubmissions,
};
