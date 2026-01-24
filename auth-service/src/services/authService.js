const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");

const AuthService = {
  authenticate: async (email, password) => {
    const user = await UserModel.findByEmail(email);

    if (!user || !user.status)
      throw new Error("User tidak ditemukan atau nonaktif");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Kredensial salah");

    const payload = {
      user_id: user.id,
      email: user.email,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    return { token };
  },

  getProfile: async (id) => {
    const user = await UserModel.findById(id);
    if (!user) throw new Error("User tidak ditemukan");
    return user;
  },
};

module.exports = AuthService;
