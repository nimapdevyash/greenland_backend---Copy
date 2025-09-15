const Joi = require("joi");

exports.createAggrementTemplateValidation = Joi.object({
  html: Joi.string().min(1).required(),
  name: Joi.string().max(50).required(),
}).options({allowUnknown: false});

exports.updatAggrementTemplateValidation = Joi.object({
  id: Joi.number().integer().positive().min(1).required(),
  html: Joi.string().min(1).required(),
  name: Joi.string().max(50).required(),
}).options({allowUnknown: false});