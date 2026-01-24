const db = require("../config/db");

const UserModel = {
  getAll: async () => {
    const start = Date.now();
    try {
      const [rows] = await db.execute(
        "SELECT u.id, u.name, u.email, u.status, ur.role FROM users u LEFT JOIN users_role ur ON u.id = ur.user_id",
      );

      return rows;
    } catch (error) {
      console.error(`[DB-ERROR] getAll failed: ${error.message}`);
      throw error;
    }
  },

  create: async (data) => {
    const { id, name, email, password, status, role } = data;

    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      await connection.execute(
        "INSERT INTO users (id, name, email, password, status) VALUES (?, ?, ?, ?, ?)",
        [id, name, email, password, status],
      );

      await connection.execute(
        "INSERT INTO users_role (id, user_id, role) VALUES (UUID(), ?, ?)",
        [id, role],
      );

      await connection.commit();
    } catch (error) {
      await connection.rollback();

      throw error;
    } finally {
      connection.release();
    }
  },

  update: async (id, data) => {
    const { name, email, status } = data;

    try {
      const [result] = await db.execute(
        "UPDATE users SET name = ?, email = ?, status = ? WHERE id = ?",
        [name, email, status, id],
      );

      return result;
    } catch (error) {
      console.error(`[DB-ERROR] update failed: ${error.message}`);
      throw error;
    }
  },

  delete: async (id) => {
    console.log(`[DB-QUERY] Deleting user ID: ${id}`);
    try {
      const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);

      return result;
    } catch (error) {
      console.error(`[DB-ERROR] delete failed: ${error.message}`);
      throw error;
    }
  },
};

module.exports = UserModel;
