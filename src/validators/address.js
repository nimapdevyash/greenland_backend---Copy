const Joi = require("joi");

exports.addAddressValidation = Joi.object({
  stateId: Joi.number().required(),
  cityId: Joi.number().required(),
  cityName: Joi.string().required(),
  stateName: Joi.string().required(),
  mainAddress1: Joi.string(),
  mainAddress2: Joi.string(),
  street: Joi.string(),
  zipCode: Joi.string().required(),
  landMark: Joi.string().required(),
  longitude: Joi.string().required(),
  latitude: Joi.string().required(),
}).options({ allowUnknown: false });

exports.updateAddressValidation = Joi.object({
  stateId: Joi.number(),
  cityId: Joi.number(),
  cityName: Joi.string(),
  stateName: Joi.string(),
  mainAddress1: Joi.string(),
  mainAddress2: Joi.string(),
  street: Joi.string(),
  zipCode: Joi.string(),
  landMark: Joi.string(),
  longitude: Joi.string(),
  latitude: Joi.string(),
}).options({ allowUnknown: false });