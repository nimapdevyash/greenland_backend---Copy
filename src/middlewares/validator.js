const httpStatus = require("http-status");

exports.validate = (schema) => async (req, res, next) => {
  try {
    console.log("Merged Input:", { ...req.body, ...req.params });

    await schema.validateAsync({ ...req["body"], ...req["params"] });
    next();
  } catch (error) {
    return res.status(httpStatus.status.BAD_REQUEST).json({
      message: error.message,
      statusCode: httpStatus.status.BAD_REQUEST,
    });
  }
};