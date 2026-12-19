const AppErorr = require("../utiles/extracterorr");

const validators = (schema) => async (req, res, next) => {
  try {
    const valid = await schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    req.body = valid;
    next();
  } catch (error) {
    next(new AppErorr(400, error?.errors.join(", ")));
  }
};

module.exports = validators;
