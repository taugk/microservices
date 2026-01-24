const internalGuard = (req, res, next) => {
  const internalKey = req.headers["x-internal-key"];

  if (internalKey !== process.env.GATEWAY_SECRET) {
    return res.status(403).json({
      message: "Forbidden: Akses langsung ke RBAC Service dilarang",
    });
  }
  next();
};

module.exports = internalGuard;
