const Joi = require("joi");
const status = ['interested', 'approved', 'rejected', 'sold','rented']

exports.addRentalInterest = Joi.object({

  propertyId: Joi.number().required(),
  contactMessage: Joi.string().required(),
  visitDate: Joi.string().required(),


}).options({ allowUnknown: false });

exports.updateRentalIntereset = Joi.object({
 id: Joi.required(),
 status:Joi.valid(...status),
 rejectionReason: Joi.string(),
 visitDate: Joi.string(),
 contactMessage: Joi.string(),

}).options({ allowUnknown: false });
