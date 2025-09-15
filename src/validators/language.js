const Joi = require('joi');

exports.addLanguage = Joi.object({
  name: Joi.string().trim().required(),
});

exports.updateLanguage = Joi.object({
  id: Joi.number().required(),
  name: Joi.string().trim().required(),
});
