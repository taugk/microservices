const express = require("express");
const cors = require("cors");
const transactionRoutes = require("../src/routes/transactionRoutes");
const config = require("../src/config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", transactionRoutes);

const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
  console.log(`Transaction Service running on port ${PORT}`);
});
