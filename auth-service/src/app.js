const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const db = require("./config/db"); // Pastikan path ke pool database benar

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Middleware Keamanan Internal
app.use((req, res, next) => {
  const internalKey = req.headers["x-internal-key"];
  if (!internalKey || internalKey !== process.env.GATEWAY_SECRET) {
    return res.status(403).json({
      status: 403,
      message: "Forbidden: Akses ditolak, hanya melalui API Gateway",
    });
  }
  next();
});

app.use("/", authRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: 500,
    message: "Terjadi kesalahan pada internal server",
  });
});

const PORT = process.env.PORT || 3001;

// Cek Koneksi Database sebelum listen
db.getConnection()
  .then((connection) => {
    console.log("✅ Database Connected Successfully!");
    connection.release();
    app.listen(PORT, () => {
      console.log(`🚀 Auth Service berjalan di port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database Connection Failed:");
    console.error(err.message);
    process.exit(1);
  });
