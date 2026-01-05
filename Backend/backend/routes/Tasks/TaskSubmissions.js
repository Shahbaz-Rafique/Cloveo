const express = require("express");
const router = express.Router();

const TaskSubmissionController = require("../../controllers/Tasks/TaskSubmissions");
const { protect } = require("../../middlewares/auth");
const rbac = require("../../middlewares/RBAC");

router.get("/getAllSubmissions", protect, rbac("admin"), TaskSubmissionController.getAllSubmissions);
router.post("/post-creation", protect, rbac("user"), TaskSubmissionController.submitPostCreationTask);

module.exports = router;
