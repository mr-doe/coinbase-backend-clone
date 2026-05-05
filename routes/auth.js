const express = require("express");
const router = express.Router();
const { register, login, logout } = require("../controllers/authController");
const { getProfile } = require("../controllers/userController");
const verifyToken = require("../middleware/verifyToken");

// POST /register — create a new account
router.post("/register", register);

// POST /login — authenticate and receive JWT cookie
router.post("/login", login);

// POST /logout — clear JWT cookie
router.post("/logout", logout);

// GET /profile — protected: only accessible with valid JWT
router.get("/profile", verifyToken, getProfile);

module.exports = router;
