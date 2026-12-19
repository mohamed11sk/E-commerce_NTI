const authentication = require("../../midelwareerorr/authmiddelware");
const {
  signup,
  confirmrmail,
  resentOTP,
  login,
  getme,
  forgetpassword,
  resetpassword,
} = require("./auth.controller");

const route = require("express").Router();

route.post("/signup", signup);
route.post("/confirm-email", confirmrmail);
route.post("/resent-OTP", resentOTP);
route.post("/login", login);
route.post("/getme", authentication, getme);
route.post("/forgetpassword", forgetpassword);
route.post("/resetpassword/:token", resetpassword);

module.exports = route;
