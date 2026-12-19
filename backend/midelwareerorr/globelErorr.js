const cleanupImage = require("../utiles/cleanupimages");
const AppErorr = require("../utiles/extracterorr");

const globelerorrs = async (err, req, res, next) => {
  var error = err;

  try {
    await cleanupImage(req);
  } catch (error) {
    console.log(`clodunart erorr ${error}`);
  }

  if (error.kind == "ObjectId")
    error = new AppErorr(400, `not foundt ${error.value}`);

  if (error.code == 11000) {
    error = new AppErorr(
      409,
      `duplicate key  ${Object.entries(error.keyValue)[0][0]} and value is ${Object.entries(error.keyValue)[0][1]}`,
    );
  }
  if (error.name == "ValidatorError") {
    error = new AppErorr(
      400,
      `${Object.values(error.errors.message)
        .map((er) => er.message)
        .join(", ")}`,
    );
  }
  if (error.name == "TokenExpiredError")
    throw AppErorr(400, "token is expired.");
  if (error.name == "JsonWebTokenErro")
    throw AppErorr(
      400,
      "'invalid token' - the header or payload could not be parsed",
    );

  if (process.env.STACKDEVELOP == "development") {
    res.status(error.status || 500).json({
      sucess: true,
      message: error.message || "inernal server error ",
      stack: error.stack,
    });
  } else {
    res.status(error.status || 500).json({
      sucess: true,
      message: error.message || "inernal server error ",
    });
  }
};

module.exports = globelerorrs;
