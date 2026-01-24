const axios = require("axios");
const db = require("../config/db");

// Endpoint produk via API Gateway
const MASTER_PRODUCT_GATEWAY =
  process.env.MASTER_PRODUCT_SERVICE_GATEWAY ||
  "http://api-gateway:3000/api/products";

const TransactionModel = {
  // Ambil transaksi aktif
  getActiveTransaction: async (pembeli_id) => {
    const query = `
      SELECT id, kode_billing, total_harga, expired_at
      FROM transaksi
      WHERE PEMBELI_id = ?
        AND status = 'BELUM_DIBAYAR'
      LIMIT 1
    `;
    const [rows] = await db.execute(query, [pembeli_id]);
    return rows[0];
  },

  // Ambil transaksi aktif untuk update (lock row)
  getActiveTransactionForUpdate: async (pembeli_id, connection) => {
    const query = `
      SELECT id, kode_billing, total_harga, expired_at
      FROM transaksi
      WHERE PEMBELI_id = ?
        AND status = 'BELUM_DIBAYAR'
      LIMIT 1
      FOR UPDATE
    `;
    const [rows] = await connection.execute(query, [pembeli_id]);
    return rows[0];
  },

  // Ambil keranjang user beserta nama produk via API Gateway
  getCartByBuyerId: async (pembeli_id, token) => {
    const [rows] = await db.execute(
      `
      SELECT k.id, k.transaksi_id, k.produk_id, k.harga, t.status
      FROM keranjang k
      JOIN transaksi t ON k.transaksi_id = t.id
      WHERE t.PEMBELI_id = ? AND t.status = 'BELUM_DIBAYAR'
      `,
      [pembeli_id],
    );

    if (rows.length === 0) return [];

    // Fetch semua produk via API Gateway
    let products = [];
    try {
      const response = await axios.get(MASTER_PRODUCT_GATEWAY, {
        headers: { Authorization: `Bearer ${token}` },
      });
      products = response.data;
    } catch (err) {
      console.error(
        "[TransactionModel] Gagal fetch produk via Gateway:",
        err.message,
      );
      throw new Error("Tidak bisa mengambil daftar produk dari Gateway");
    }

    return rows.map((item) => {
      const prod = products.find((p) => p.id === item.produk_id);
      return { ...item, nama_produk: prod?.name || "Produk tidak ditemukan" };
    });
  },

  // Simpan item keranjang
  createCartItem: async (data, connection = db) => {
    const query = `
      INSERT INTO keranjang (id, transaksi_id, produk_id, harga)
      VALUES (?, ?, ?, ?)
    `;
    return await connection.execute(query, [
      data.id,
      data.transaksi_id,
      data.produk_id,
      data.harga,
    ]);
  },

  // Buat transaksi baru
  createTransaction: async (data, connection = db) => {
    const query = `
      INSERT INTO transaksi 
      (id, PEMBELI_id, kode_billing, total_harga, status, expired_at, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, NOW())
    `;
    return await connection.execute(query, [
      data.id,
      data.pembeli_id,
      data.kode_billing,
      data.total_harga || 0,
      data.status || "BELUM_DIBAYAR",
      data.expired_at,
    ]);
  },

  // Ambil riwayat transaksi user
  getHistoryByUserId: async (pembeli_id, token) => {
    const [rows] = await db.execute(
      `
      SELECT t.id, t.kode_billing, t.total_harga, t.status, t.created_at
      FROM transaksi t
      WHERE t.PEMBELI_id = ?
      ORDER BY t.created_at DESC
      `,
      [pembeli_id],
    );

    if (!rows.length) return [];

    // Fetch produk via Gateway
    let products = [];
    try {
      const response = await axios.get(MASTER_PRODUCT_GATEWAY, {
        headers: { Authorization: `Bearer ${token}` },
      });
      products = response.data;
    } catch (err) {
      console.error(
        "[TransactionModel] Gagal fetch produk via Gateway:",
        err.message,
      );
      throw new Error("Tidak bisa mengambil daftar produk");
    }

    const history = await Promise.all(
      rows.map(async (t) => {
        const [cartItems] = await db.execute(
          "SELECT produk_id FROM keranjang WHERE transaksi_id = ?",
          [t.id],
        );

        const daftar_produk = cartItems
          .map((c) => {
            const prod = products.find((p) => p.id === c.produk_id);
            return prod?.name || "Produk tidak ditemukan";
          })
          .join(", ");

        return { ...t, daftar_produk };
      }),
    );

    return history;
  },

  // Update status transaksi
  updateStatus: async (id, status) => {
    const query = `UPDATE transaksi SET status = ? WHERE id = ?`;
    return await db.execute(query, [status, id]);
  },
};

module.exports = TransactionModel;
