const express = require("express");
const app = express();
const userRoutes = require("./src/routes/rbacRoutes");
const internalGuard = require("./src/middlewares/internalGuard");

app.use(express.json());

app.use("/users", internalGuard, userRoutes);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`RBAC Service running on port ${PORT}`));
