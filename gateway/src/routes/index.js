const express = require("express");
const router = express.Router();
const proxy = require("../controllers/proxyController");
const auth = require("../middlewares/auth");
const rbac = require("../middlewares/rbac");
const config = require("../config"); // Gunakan config terpusat

// DEBUG: Pastikan URL terdeteksi saat startup
console.log(
  "[GATEWAY-ROUTING] Initializing routes with Services:",
  config.services,
);

// --- AUTH SERVICE ---
router.post("/login", proxy.forward(config.services.auth));
router.post("/refresh-token", proxy.forward(config.services.auth));
router.get("/me", auth, proxy.forward(config.services.auth));

// --- RBAC SERVICE (User Management) ---
router.get(
  "/users",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.rbac),
);
router.post(
  "/users",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.rbac),
);
router.put(
  "/users/:id",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.rbac),
);
router.delete(
  "/users/:id",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.rbac),
);

// --- MASTER SERVICE (Products) ---
router.get(
  "/products",
  auth,
  rbac(["ADMIN", "PEMBELI"]),
  proxy.forward(config.services.master),
);
router.get(
  "/products/:id",
  auth,
  rbac(["ADMIN", "PEMBELI"]),
  proxy.forward(config.services.master),
);
router.post(
  "/products",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.master),
);
router.put(
  "/products/:id",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.master),
);
router.delete(
  "/products/:id",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.master),
);

// --- TRANSACTION SERVICE ---
router.post(
  "/cart/add",
  auth,
  rbac(["PEMBELI"]),
  proxy.forward(config.services.transaction),
);
router.get(
  "/cart/:PEMBELI_id",
  auth,
  rbac(["PEMBELI"]),
  proxy.forward(config.services.transaction),
);
router.post(
  "/checkout",
  auth,
  rbac(["PEMBELI"]),
  proxy.forward(config.services.transaction),
);
router.get(
  "/transactions/:PEMBELI_id",
  auth,
  rbac(["PEMBELI"]),
  proxy.forward(config.services.transaction),
);
router.put(
  "/transactions/:id/pay",
  auth,
  rbac(["ADMIN"]),
  proxy.forward(config.services.transaction),
);

module.exports = router;
