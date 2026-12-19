const AppErorr = require("../utiles/extracterorr");

const restictTo =
  (...roles) =>
  async (req, res, next) => {
    if (roles.includes(req.user.role)) {
      next();
    } else {
      throw new AppErorr(403, " for only adim");
    }
  };
module.exports = restictTo;
