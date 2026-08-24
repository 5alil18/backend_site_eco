const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const authMiddleWare = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).send("ivalid token");
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const exist = await User.findById(decoded.id);
    if (!exist) {
      return res.status(404).send("user not found");
    }
    req.user = exist;
    next();
  } catch (e) {
    res.status(401).send(e.message);
  }
};

module.exports = authMiddleWare;
