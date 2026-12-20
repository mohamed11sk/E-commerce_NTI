const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const AppErorr = require("../utiles/extracterorr");
const User = require("../feature/user/user.mode");

const jwtVerify = promisify(jwt.verify);

const authentication = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      throw new AppErorr(401, "You are not authorized");
    }

    if (!authorization.startsWith("Bearer ")) {
      throw new AppErorr(401, "Invalid token format");
    }

    const token = authorization.split(" ")[1];

    const payload = await jwtVerify(token, process.env.KEYTOKEN);
    const user = await User.findById(payload.id);
    if (!user) throw new AppErorr(401, "please login agian ");
    if (user.versionKey !== payload.versionKey)
      throw new AppErorr(401, "please login agian ");

    req.user = payload;
    next();
  } catch (error) {
    throw new AppErorr(401, "not authorization pleaswe login first ");
  }
};

module.exports = authentication;
