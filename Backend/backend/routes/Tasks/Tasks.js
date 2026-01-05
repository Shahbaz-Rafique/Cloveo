const express = require("express");
const router = express.Router();

const TaskController = require("../../controllers/Tasks/Tasks");
const { protect } = require("../../middlewares/auth");
const rbac = require("../../middlewares/RBAC");

router.post("/", protect, rbac(["admin"]), TaskController.createTask);
router.get("/",protect,rbac(["admin", "user"]), TaskController.getTasks);
router.get("/:id", protect, rbac(["admin", "user"]), TaskController.getTaskById);
router.patch("/:id/pause", protect, rbac("admin"), TaskController.pauseTask);
router.patch("/:id/activate", protect, rbac("admin"), TaskController.activateTask);
router.patch("/:id", protect, rbac("admin"), TaskController.updateTask);
router.delete("/:id", protect, rbac("admin"), TaskController.deleteTask);

module.exports = router;
