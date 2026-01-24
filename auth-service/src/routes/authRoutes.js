const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/authController");
const guard = require("../middlewares/guard");

router.post("/login", guard, AuthController.login);
router.post("/refresh-token", guard, AuthController.refreshToken);

router.get("/me", guard, AuthController.getMe);

module.exports = router;
