const internalGuard = (req, res, next) => {
  const internalKey = req.headers["x-internal-key"];

  if (!internalKey || internalKey !== process.env.GATEWAY_SECRET) {
    return res.status(403).json({
      message: "Forbidden: Akses hanya diperbolehkan melalui API Gateway.",
    });
  }

  next();
};

module.exports = internalGuard;
