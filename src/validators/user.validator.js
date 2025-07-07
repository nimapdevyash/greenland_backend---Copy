const Joi = require("joi");

exports.createUserValidation = Joi.object({
  firstName: Joi.string()
    .pattern(/^[A-Za-z]+$/)
    .max(50)
    .required()
    .messages({
      "string.pattern.base": "First name must contain only alphabets.",
    }),

  lastName: Joi.string()
    .pattern(/^[A-Za-z]+$/)
    .max(50)
    .required()
    .messages({
      "string.pattern.base": "Last name must contain only alphabets.",
    }),

  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)
    .required()
    .messages({
      "string.pattern.base":
        "Password must have at least 1 uppercase, 1 lowercase, 1 number, and 1 special character.",
    }),

  userName: Joi.string().max(50).required(),
  email: Joi.string().email().required(),
  mobileNumber: Joi.string().min(10).max(12),
  roleId: Joi.number().min(1).required(),
}).options({ allowUnknown: false });
