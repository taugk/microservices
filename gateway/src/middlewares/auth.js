const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthenticated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.headers["x-user-id"] = decoded.user_id;
    req.headers["x-user-role"] = decoded.role;
    req.headers["x-user-email"] = decoded.email;

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or Expired Token",
      reason: err.message,
    });
  }
};
