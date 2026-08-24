const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const validator = require("validator");
const senderEmail = require("../config/mailer");



const getAllUsers = async () => {
  const get = await User.find().select("-password -isVerified");
  if (get.length === 0) {
    throw new Error("users not found");
  }
  return get;
};

///////////////////////////register

const register = async (data) => {
  const { name, email, password } = data;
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
      role: createUser.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
  createUser.tokenVerification = token;
  await createUser.save();
  await senderEmail(
    email,
    `http://localhost:3001/verify-email/${token}`, ////////////////////// he sould being like url in react (a component)
    "email verification",
  );

  return {
    token,
    createUser,
  };
};

////////////////email Verrification

const verifyEmail = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const exist = await User.findOne({
    _id: decoded.id,
    tokenVerification: token,
  });
  if (!exist) {
    throw new Error("user not found or token is expried");
  }
  exist.tokenVerification = null;
  exist.isVerified = true;
  await exist.save();

  return {
    message: "user verifed successfuly",
  };
};

/////////////////////////forgot password
const forgotPassword = async (data) => {
  const { email } = data;
  if (!validator.isEmail(email)) {
    throw new Error("invalid email");
  }
  const exist = await User.findOne({ email });
  if (!exist) {
    throw new Error("this email does not exist");
  }
  const token = jwt.sign(
    {
      id: exist._id,
      role: exist.role,
    },

    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
  exist.tokenReset = token;
  await exist.save();

  await senderEmail(
    exist.email,
    `http://localhost:3001/reset-password/${token}`, //if faut faire url comme il est dans react
    "you want to reset your password !",
  );
  return {
    msg: "verfify your email",
    token
  }
};

////////////////////////reset Password

const resetPassword = async (token, newPassword) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const exist = await User.findOne({ _id: decoded.id, tokenReset: token });
  if (!exist) {
    throw new Error("token is expired");
  }
  const hashPassword = await bcrypt.hash(newPassword, 10);
  exist.password = hashPassword;
  exist.tokenReset = null;
  await exist.save();
  return {
    msg: "the password is changed successfuly",
  };
};

//////////////////////////login

const login = async (data) => {
  const { name, email, password } = data;
  if (!validator.isEmail(email)) {
    throw new Error("invalid email");
  }
  if (!email || !password) {
    throw new Error("all field are required");
  }
  const exist = await User.findOne({ email });
  if (!exist) {
    throw new Error("this user is not exist you should signup");
  }
  const compare = await bcrypt.compare(password, exist.password);
  if (!compare) {
    throw new Error("email and password are incorrect");
  }
  if (!exist.isVerified) {
    throw new Error("verify your email");
  }
  const token = jwt.sign(
    {
      id: exist._id,
      role: exist.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
  return {
    token,
    user: {
      id: exist._id,
      email: exist.email,
    },
  };
};

module.exports = {
  register,
  login,
  verifyEmail,
  resetPassword,
  forgotPassword,
  getAllUsers
};
