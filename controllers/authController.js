const {
  getAllUsers,
  register,
  login,
  verifyEmail,
  resetPassword,
  forgotPassword,
} = require("../services/authService");

const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.status(200).json({
      msg: "all users",
      users: users,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const registerController = async (req, res) => {
  try {
    const user = await register(req.body);
    res.status(200).json({
      msg: "verify your email",
      data: user,
    });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const verifyEmailController = async (req, res) => {
  try {
    const { token } = req.params;
    const verify = await verifyEmail(token);
    res.status(200).json(verify);
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const forgotPasswordController = async (req, res) => {
  try {
    const forgot = await forgotPassword(req.body);
    res.status(200).json(forgot);
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const resetPasswordController = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;
    const reset = await resetPassword(token, newPassword);
    res.status(200).json(reset);
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const loginController = async (req, res) => {
  try {
    const user = await login(req.body);
    res.status(200).json({
      msg: "login successful, welcome back",
      data: user,
    });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

module.exports = {
  getAllUsersController,
  loginController,
  registerController,
  resetPasswordController,
  forgotPasswordController,
  verifyEmailController,
};
