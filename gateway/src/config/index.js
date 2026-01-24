const dotenv = require("dotenv");
dotenv.config();

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,
  gatewaySecret: process.env.GATEWAY_SECRET,
  services: {
    auth: process.env.AUTH_SERVICE_URL || "http://localhost:3001",
    rbac: process.env.RBAC_SERVICE_URL || "http://localhost:3002",
    master: process.env.MASTER_SERVICE_URL || "http://localhost:3003",
    transaction: process.env.TRANSACTION_SERVICE_URL || "http://localhost:3004",
  },
};
