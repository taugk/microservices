module.exports = (roles) => {
  return (req, res, next) => {
    const userRole = req.user?.role || req.headers["x-user-role"];

    if (!userRole || !roles.includes(userRole)) {
      console.warn(
        `[GATEWAY-RBAC] Forbidden: Role '${userRole}' cannot access this route.`,
      );
      return res.status(403).json({ message: "Forbidden: Access Denied" });
    }

    next();
  };
};
