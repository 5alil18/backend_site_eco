const roleMiddleWare = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        msg: "unauthorized (you should be an admin to access)",
      });
    }
    next()
  };
};

module.exports = roleMiddleWare