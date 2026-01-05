const express = require("express");
const router = express.Router();

const authController = require("../../controllers/Auth/authentication");

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.get("/verify-email/:token", authController.verifyEmail);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password/:token", authController.resetPassword);
router.post("/onboarding/:userId", authController.completeOnboarding);

module.exports = router;
