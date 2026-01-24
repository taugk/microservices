const TransactionModel = require("../models/transactionModel");
const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");

const TransactionController = {
  checkout: async (req, res) => {
    let connection;
    try {
      const pembeli_id = req.headers["x-user-id"];
      const token = req.headers["authorization"]?.split(" ")[1];

      if (!pembeli_id || !token) {
        return res.status(401).json({ message: "User ID atau token missing" });
      }

      connection = await db.getConnection();
      await connection.beginTransaction();

      const activeTrans = await TransactionModel.getActiveTransactionForUpdate(
        pembeli_id,
        connection,
      );

      if (!activeTrans) {
        await connection.rollback();
        return res.status(404).json({
          message: "Tidak ada transaksi aktif. Tambahkan item ke keranjang.",
        });
      }

      const cartItems = await TransactionModel.getCartByBuyerId(
        pembeli_id,
        token,
      );

      if (!cartItems.length) {
        await connection.rollback();
        return res.status(400).json({ message: "Keranjang kosong" });
      }

      const total_harga = cartItems.reduce(
        (sum, item) => sum + Number(item.harga || 0),
        0,
      );

      await connection.execute(
        "UPDATE transaksi SET total_harga = ? WHERE id = ?",
        [total_harga, activeTrans.id],
      );

      await connection.commit();

      return res.status(200).json({
        message: "Billing berhasil dibuat",
        data: {
          id: activeTrans.id,
          kode_billing: activeTrans.kode_billing,
          total_harga,
          expired_at: activeTrans.expired_at,
        },
      });
    } catch (error) {
      if (connection) await connection.rollback();
      console.error("[TransactionController] Checkout error:", error.message);
      return res.status(500).json({
        message: "Gagal membuat billing",
        error: error.message,
      });
    } finally {
      if (connection) connection.release();
    }
  },

  getHistory: async (req, res) => {
    try {
      const pembeli_id = req.headers["x-user-id"];
      const token = req.headers["authorization"]?.split(" ")[1];

      if (!pembeli_id || !token) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const history = await TransactionModel.getHistoryByUserId(
        pembeli_id,
        token,
      );

      return res.status(200).json(history);
    } catch (error) {
      console.error("[TransactionController] History error:", error.message);
      return res.status(500).json({ message: error.message });
    }
  },

  updatePayment: async (req, res) => {
    try {
      const userRole = req.headers["x-user-role"];
      if (userRole !== "ADMIN") {
        return res
          .status(403)
          .json({ message: "Hanya Admin yang bisa mengubah status" });
      }

      const transactionId = req.params.id;
      await TransactionModel.updateStatus(transactionId, "SUDAH_DIBAYAR");

      return res.status(200).json({ message: "Status pembayaran diperbarui" });
    } catch (error) {
      console.error(
        "[TransactionController] UpdatePayment error:",
        error.message,
      );
      return res.status(500).json({ message: error.message });
    }
  },
};

module.exports = TransactionController;
