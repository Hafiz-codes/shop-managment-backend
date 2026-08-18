const express = require("express");
const authMiddleware = require("../Middlewares/auth.middleware");
const roleMiddleware = require("../Middlewares/role.middleware");

const router = express.Router();

// Protected profile route
router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "You are authenticated",
    user: req.user,
  });
});

// Admin only route
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware(["admin"]),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
      user: req.user,
    });
  }
);

module.exports = router;