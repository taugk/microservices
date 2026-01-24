const db = require("../config/db");

const UserModel = {
  findByEmail: async (email) => {
    console.log(`[DB-QUERY] Executing findByEmail for: ${email}`);
    const start = Date.now();
    try {
      const query = `
            SELECT u.*, ur.role 
            FROM users u 
            LEFT JOIN users_role ur ON u.id = ur.user_id 
            WHERE u.email = ?
        `;
      const [rows] = await db.execute(query, [email]);

      const duration = Date.now() - start;
      console.log(
        `[DB-QUERY] findByEmail finished in ${duration}ms. Found: ${rows.length > 0}`,
      );

      return rows[0];
    } catch (error) {
      console.error(`[DB-ERROR] findByEmail failed: ${error.message}`);
      throw error;
    }
  },

  findById: async (id) => {
    console.log(`[DB-QUERY] Executing findById for ID: ${id}`);
    try {
      // PERBAIKAN: Melakukan JOIN ke tabel users_role agar field 'role' muncul di profil
      const query = `
            SELECT u.id, u.name, u.email, u.status, u.created_at, ur.role 
            FROM users u
            LEFT JOIN users_role ur ON u.id = ur.user_id 
            WHERE u.id = ?
        `;
      const [rows] = await db.execute(query, [id]);
      console.log(
        `[DB-QUERY] findById result: ${rows.length > 0 ? "User Found" : "Not Found"}`,
      );
      return rows[0];
    } catch (error) {
      console.error(`[DB-ERROR] findById failed: ${error.message}`);
      throw error;
    }
  },

  checkUserStatus: async (id) => {
    console.log(`[DB-QUERY] Checking status for User ID: ${id}`);
    try {
      const [rows] = await db.execute("SELECT status FROM users WHERE id = ?", [
        id,
      ]);
      return rows[0];
    } catch (error) {
      console.error(`[DB-ERROR] checkUserStatus failed: ${error.message}`);
      throw error;
    }
  },
};

module.exports = UserModel;
