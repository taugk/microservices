const AuthService = require("../services/authService");

const AuthController = {
  login: async (req, res) => {
    

    try {
      const { email, password } = req.body || {};

      // Validasi awal sebelum memanggil service
      if (!email || !password) {
       
        return res
          .status(400)
          .json({ message: "Email dan password wajib diisi" });
      }

      const result = await AuthService.authenticate(email, password);

      
      res.status(200).json(result);
    } catch (error) {
     
      res.status(401).json({ message: error.message });
    }
  },

  getMe: async (req, res) => {
    // Identitas dari Gateway (Header Injection)
    const userId = req.headers["x-user-id"];
    const userRole = req.headers["x-user-role"];

    

    try {
      if (!userId) {
        
        return res
          .status(400)
          .json({ message: "User ID tidak ditemukan dalam request" });
      }

      const user = await AuthService.getProfile(userId);
      res.status(200).json(user);
    } catch (error) {
      
      res.status(404).json({ message: error.message });
    }
  },

  refreshToken: async (req, res) => {
    
    try {
      const { token } = req.body || {};
      if (!token) throw new Error("Refresh token tidak disertakan");

      const result = await AuthService.refresh(token);
      res.status(200).json(result);
    } catch (error) {
     
      res.status(401).json({ message: error.message });
    }
  },
};

module.exports = AuthController;
