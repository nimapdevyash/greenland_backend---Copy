const Joi = require('joi');

exports.addAmenitiesValidation = Joi.object({
  name: Joi.string().trim().required(),
  description: Joi.string().trim().required(),
});

exports.updateAmenitiesValidation = Joi.object({
  id: Joi.number().required(),
  name: Joi.string().trim().optional(),
  description: Joi.string().trim().optional(),
});
