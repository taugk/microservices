require("dotenv").config();
const express = require("express");
const app = express();
const productRoutes = require("./src/routes/productRoutes");
const internalGuard = require("./src/middlewares/internalGuard");

app.use(express.json());

// Logging Middleware sederhana untuk debugging awal
app.use((req, res, next) => {
  console.log(`[MASTER-SERVICE] Incoming Request: ${req.method} ${req.url}`);
  next();
});

// Mounting rute produk dengan proteksi Internal Key
app.use("/products", internalGuard, productRoutes);

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`\n==========================================`);
  console.log(`MASTER SERVICE (PRODUCT) running on port ${PORT}`);
  console.log(`==========================================`);
});
