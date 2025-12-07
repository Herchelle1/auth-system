// routes/protectedRoutes.js
const express = require("express");
const { auth, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

// Any logged-in user
router.get("/profile", auth, (req, res) => {
  res.json({ message: "Profile data", user: req.user });
});

// Only admin
router.get("/admin-only", auth, requireRole("admin"), (req, res) => {
  res.json({ message: "Welcome Admin!" });
});

module.exports = router;
