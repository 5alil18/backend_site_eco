const express = require("express");
const router = express.Router();
const {
  loginController,
  registerController,
  resetPasswordController,
  forgotPasswordController,
  verifyEmailController,
} = require("../controllers/authController");

const authMiddleWare = require("../middleWare/authMidlleWare");
const roleMiddleWare = require("../middleWare/roleMiddleWare");

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/verifyEmail/:token", verifyEmailController);
router.post("/forgotPassword", forgotPasswordController);
router.post("/resetPassword/:token", resetPasswordController);

module.exports = router;
