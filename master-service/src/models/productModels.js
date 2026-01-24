const db = require("../config/db");

const ProductModel = {
  getAll: async () => {
    const start = Date.now();
    try {
      const [rows] = await db.execute(
        "SELECT id, name, harga, created_at FROM products ORDER BY created_at DESC",
      );

      return rows;
    } catch (error) {
      console.error(`[DB-ERROR] getAll failed: ${error.message}`);
      throw error;
    }
  },

  create: async (data) => {
    const { id, name, harga } = data;

    const start = Date.now();
    try {
      const [result] = await db.execute(
        "INSERT INTO products (id, name, harga, created_at) VALUES (?, ?, ?, NOW())",
        [id, name, harga],
      );

      return result;
    } catch (error) {
      console.error(`[DB-ERROR] create failed: ${error.message}`);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const [rows] = await db.execute(
        "SELECT id, name, harga, created_at FROM products WHERE id = ?",
        [id],
      );
      return rows[0];
    } catch (error) {
      console.error(`[DB-ERROR] getById failed: ${error.message}`);
      throw error;
    }
  },

  // --- TAMBAHKAN METODE UPDATE DI BAWAH INI ---
  update: async (id, data) => {
    const { name, harga } = data;

    const start = Date.now();
    try {
      const [result] = await db.execute(
        "UPDATE products SET name = ?, harga = ? WHERE id = ?",
        [name, harga, id],
      );

      return result;
    } catch (error) {
      console.error(`[DB-ERROR] update failed: ${error.message}`);
      throw error;
    }
  },

  delete: async (id) => {
    const start = Date.now();
    try {
      const [result] = await db.execute("DELETE FROM products WHERE id = ?", [
        id,
      ]);

      return result;
    } catch (error) {
      console.error(`[DB-ERROR] delete failed: ${error.message}`);
      throw error;
    }
  },
};

module.exports = ProductModel;
