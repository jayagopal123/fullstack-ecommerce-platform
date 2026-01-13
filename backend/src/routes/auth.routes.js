const express = require("express");
const router = express.Router();
const authenticationController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/user/register", authenticationController.userRegister);
router.post("/user/login", authenticationController.userLogin);

// Route to check if user is authenticated and return user info
router.get("/user/me", authMiddleware, authenticationController.getMe);

module.exports = router;
