const Joi = require("joi");

exports.createAppSettingsValidation = Joi.object({
  value: Joi.string().min(1).required(),
  name: Joi.string().max(50).required(),
}).options({allowUnknown: false});

exports.updateAppSettingsValidation = Joi.object({
  id: Joi.number().integer().positive().min(1).required(),
  value: Joi.string().min(1).required(),
  name: Joi.string().max(50).required(),
}).options({allowUnknown: false});