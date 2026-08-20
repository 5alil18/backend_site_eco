const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const validator = require("validator");
const sernderEmail = require("../config/sernderEmail");
const getAllUsers = async () => {
  const get = await User.find().select("-password", "-isVerified");
  if (get.length === 0) {
    throw new Error("users not found");
  }
  return get;
};

const register = async (data) => {
  const { name, email, password, isverified } = data;
  if (!validator.isEmail(email)) {
    throw new Error("invalid email");
  }
  if (!name || !email || !password) {
    throw new Error("all field are required");
  }
  const user = await User.findOne({ email });
  if (user) {
    throw new Error("this user is already exist");
  }
  const hashPassword = await bcrypt.hash(password, 10);
  const createUser = await User.create({
    name,
    email,
    password: hashPassword,
  });
  const token = jwt.sign(
    {
      id: createUser._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
  
  return {
    token,
    createUser,
  };
};
