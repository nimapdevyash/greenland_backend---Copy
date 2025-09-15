const Joi = require("joi");

exports.addReportValidation = Joi.object({
  propertyId: Joi.number().min(1).optional(),
  serviceProviderId: Joi.number().min(1).optional(),
  description: Joi.string().required(),
}).min(2).max(2).options({allowUnknown: false});


exports.updateReportValidation = Joi.object({
  id: Joi.number().min(1).required(),
  description: Joi.string().required(),
}).options({allowUnknown: false});