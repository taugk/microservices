module.exports = (req, res, next) => {
  const internalKey = req.headers["x-internal-key"];

  if (internalKey !== process.env.GATEWAY_SECRET) {
    return res.status(403).json({
      message: "Forbidden: Direct access to backend service is not allowed",
    });
  }
  next();
};
