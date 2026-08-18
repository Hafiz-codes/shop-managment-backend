const express = require("express");

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../Controllers/product.controller");

const authMiddleware = require("../Middlewares/auth.middleware");
const roleMiddleware = require("../Middlewares/role.middleware");

const router = express.Router();

// Get all products - public
router.get("/", getProducts);

// Get single product - public
router.get("/:id", getProduct);

// Admin - Add product
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  createProduct
);

// Admin - Update product
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  updateProduct
);

// Admin - Delete product
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin"]),
  deleteProduct
);

module.exports = router;