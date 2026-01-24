const express = require("express");
const cors = require("cors");
const routes = require("./src/routes");
const config = require("./src/config");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

const PORT = config.port || 3000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Routing to Auth: ${config.services.auth}`);
  console.log(`Routing to RBAC: ${config.services.rbac}`);
  console.log(`Routing to Master: ${config.services.master}`);
  console.log(`Routing to Transaction: ${config.services.transaction}`);
});
