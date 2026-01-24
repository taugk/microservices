const db = require("../config/db");
const TransactionModel = require("../models/transactionModel");
const { v4: uuidv4 } = require("uuid");
const axios = require("axios");

const MASTER_PRODUCT_GATEWAY =
  process.env.MASTER_PRODUCT_SERVICE_GATEWAY ||
  "http://api-gateway:3000/api/products";

const CartController = {
  addToCart: async (req, res) => {
    let connection;
    try {
      const { produk_id, harga } = req.body;
      const pembeli_id = req.headers["x-user-id"];
      const token = req.headers["authorization"]?.split(" ")[1];

      if (!pembeli_id)
        return res.status(401).json({ message: "User ID missing" });
      if (!token)
        return res.status(401).json({ message: "Authorization token missing" });

      connection = await db.getConnection();
      await connection.beginTransaction();

      let activeTrans = await TransactionModel.getActiveTransactionForUpdate(
        pembeli_id,
        connection,
      );

      let transaksi_id;

      if (!activeTrans) {
        transaksi_id = uuidv4();
        await TransactionModel.createTransaction(
          {
            id: transaksi_id,
            pembeli_id,
            kode_billing: `SIM-${uuidv4().substring(0, 8).toUpperCase()}`,
            total_harga: 0,
            status: "BELUM_DIBAYAR",
            expired_at: new Date(Date.now() + 24 * 60 * 60 * 1000),
          },
          connection,
        );
      } else {
        transaksi_id = activeTrans.id;
      }

      await TransactionModel.createCartItem(
        {
          id: uuidv4(),
          transaksi_id,
          produk_id,
          harga,
        },
        connection,
      );

      await connection.commit();

      return res.status(201).json({
        message: "Produk berhasil ditambahkan ke keranjang",
        transaksi_id,
      });
    } catch (error) {
      if (connection) await connection.rollback();
      console.error(error);
      return res.status(500).json({ message: error.message });
    } finally {
      if (connection) connection.release();
    }
  },

  getCart: async (req, res) => {
    try {
      const pembeli_id = req.headers["x-user-id"];
      const token = req.headers["authorization"]?.split(" ")[1];

      if (!pembeli_id)
        return res.status(401).json({ message: "User ID missing" });
      if (!token)
        return res.status(401).json({ message: "Authorization token missing" });

      const items = await TransactionModel.getCartByBuyerId(pembeli_id, token);
      return res.status(200).json({ items });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: error.message });
    }
  },
};

module.exports = CartController;
