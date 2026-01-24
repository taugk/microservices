const UserModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

const UserController = {
  listUsers: async (req, res) => {
    const actorRole = req.headers["x-user-role"];

    try {
      const users = await UserModel.getAll();

      res.status(200).json(users);
    } catch (error) {
      console.error(`[RBAC-SERVICE] !!! ListUsers Error: ${error.message}`);
      res.status(500).json({ message: error.message });
    }
  },

  createUser: async (req, res) => {
    const { email, role, name, password } = req.body;

    try {
      // Log Payload Masuk

      if (!email || !password || !name) {
        console.warn("[RBAC-SERVICE] Rejected: Missing required fields");
        return res
          .status(400)
          .json({ message: "Field name, email, dan password wajib diisi" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newId = uuidv4();

      await UserModel.create({
        id: newId,
        name,
        email,
        password: hashedPassword,
        status: true,
        role: role || "PEMBELI",
      });

      res.status(201).json({ message: "User created successfully", id: newId });
    } catch (error) {
      console.error(`[RBAC-SERVICE] !!! CreateUser Failed: ${error.message}`);
      res.status(400).json({ message: error.message });
    }
  },

  updateUser: async (req, res) => {
    const { id } = req.params;

    try {
      const { name, email, status } = req.body;

      const result = await UserModel.update(id, { name, email, status });

      // Cek apakah ada baris yang benar-benar terupdate
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User tidak ditemukan" });
      }

      res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
      console.error(`[RBAC-SERVICE] !!! UpdateUser Failed: ${error.message}`);
      res.status(500).json({ message: error.message });
    }
  },

  removeUser: async (req, res) => {
    const { id } = req.params;
    const actorId = req.headers["x-user-id"];
    const actorRole = req.headers["x-user-role"];

    try {
      // Proteksi 1: Admin tidak bisa menghapus dirinya sendiri
      if (id === actorId) {
        return res
          .status(400)
          .json({ message: "Tidak dapat menghapus akun sendiri" });
      }

      const result = await UserModel.delete(id);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User tidak ditemukan" });
      }

      res.status(200).json({ message: "User deleted" });
    } catch (error) {
      console.error(`[RBAC-SERVICE] !!! DeleteUser Failed: ${error.message}`);
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = UserController;
