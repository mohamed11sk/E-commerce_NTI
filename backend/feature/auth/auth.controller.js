const User = require("../user/user.mode");
const auth = require("./auth.services");

exports.signup = async (req, res) => {
  const user = await auth.signup(req.body);

  res.status(200).json({
    success: true,
    message: "user creat susssfuly",
    data: user,
  });
};
exports.resentOTP = async (req, res) => {
  const message = await auth.resentOTP(req.body);

  res.status(200).json({
    success: true,
    message,
  });
};
exports.confirmrmail = async (req, res) => {
  const message = await auth.confirmrmail(req.body);

  res.status(200).json({
    success: true,
    message,
  });
};
exports.login = async (req, res) => {
  const token = await auth.login(req.body);
  res.status(200).json({
    success: true,
    message: "login sucessfuly",
    data: token,
  });
};
exports.getme = async (req, res) => {
  const user = await auth.getme(req.user.id);
  res.status(200).json({
    success: true,
    data: user,
  });
};

exports.forgetpassword = async (req, res) => {
  const message = await auth.forgetpassword(req.body);

  res.status(200).json({
    success: true,
    message,
  });
};

exports.resetpassword = async (req, res) => {
  const user = await auth.resetpassword({
    password: req.body.password,
    token: req.params.token,
  });

  res.status(200).json({
    success: true,
    data: user,
  });
};
