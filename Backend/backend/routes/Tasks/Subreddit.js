const express = require("express");
const router = express.Router();
const SubReditController = require("../../controllers/Tasks/Subreddit");

const { protect } = require("../../middlewares/auth");
const rbac = require("../../middlewares/RBAC");

router.get("/search", protect, rbac(["admin"]), SubReditController.searchSubreddits);
router.post("/save", protect, rbac(["admin"]), SubReditController.saveSubreddits);
router.get("/", protect, rbac(["admin", "user"]), SubReditController.getSavedSubreddits);
router.delete("/:id", protect, rbac(["admin"]), SubReditController.deleteSubreddit);
router.post("/bulk-delete", protect, rbac(["admin"]), SubReditController.bulkDeleteSubreddits);

module.exports = router;
