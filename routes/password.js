const express = require("express");
const router = express.Router();
const passwordController = require("../controllers/password_controller");

router.get("/forgot", passwordController.forgotPassword);
router.post("/forgot", passwordController.sendResetLink);
router.get("/reset/:token", passwordController.resetPasswordForm);
router.post("/reset/:token", passwordController.resetPassword);

module.exports = router;
