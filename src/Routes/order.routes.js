const express = require("express");

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../Controllers/order.controller");

const authMiddleware = require("../Middlewares/auth.middleware");
const roleMiddleware = require("../Middlewares/role.middleware");

const router = express.Router();

// Customer - Place Order
router.post(
  "/",
  authMiddleware,
  createOrder
);

// Customer - My Orders
router.get(
  "/my-orders",
  authMiddleware,
  getMyOrders
);

// Admin - Get All Orders
router.get(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  getAllOrders
);

// Admin - Update Order Status
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware(["admin"]),
  updateOrderStatus
);

module.exports = router;