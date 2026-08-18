const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./src/Config/db");

const authRoutes = require("./src/Routes/auth.routes");
const userRoutes = require("./src/Routes/user.routes");
const productRoutes = require("./src/Routes/product.routes");
const orderRoutes = require("./src/Routes/order.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Shop Management API is running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});