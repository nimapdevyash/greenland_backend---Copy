const Joi = require("joi");

exports.addPropertyTypeValidation = Joi.object({
  name: Joi.string().required(),
}).options({ allowUnknown: false });

exports.updatePropertyTypeValidation = Joi.object({
  id: Joi.number().required(),
  name: Joi.string().required(),
}).options({ allowUnknown: false });