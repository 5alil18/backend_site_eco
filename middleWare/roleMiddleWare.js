const roleMiddleWare = (...roles) => {
  return (req, res, nex) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        msg: "unauthorized",
      });
    }
  };
};

module.exports = roleMiddleWare