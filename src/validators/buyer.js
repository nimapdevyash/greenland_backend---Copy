const Joi = require("joi");
const status = ['interested', 'approved', 'rejected', 'sold','rented']

exports.addPropertyInterest = Joi.object({
  id: Joi.number().required(),
  contactMessage: Joi.string().required(),
  visitDate: Joi.string().required(),


}).options({ allowUnknown: false });

exports.updatePropertyIntereset = Joi.object({
 id: Joi.required(),
 status:Joi.valid(...status),
 rejectionReason: Joi.string(),
 visitDate: Joi.string(),
 contactMessage: Joi.string(),

}).options({ allowUnknown: false });
