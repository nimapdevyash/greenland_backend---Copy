const Joi = require("joi");
const { approval_status_enums } = require("../../utils/enums");

exports.addServiceProviderValidation = Joi.object({
  serviceId: Joi.number().integer().min(1).required(),
  businessName: Joi.string().max(100).required(),
  price: Joi.number().positive().precision(2).required(),
  description: Joi.string().required(),
  serviceSpecializationId: Joi.number(),
  email: Joi.string().optional(),
  addressId: Joi.number().optional(),
}).options({ allowUnknown: false });

exports.updateServiceProviderValidation = Joi.object({
  id: Joi.number().integer().required(),
  serviceId: Joi.number().integer().optional(),
  businessName: Joi.string().max(100).optional(),
  price: Joi.number().precision(2).optional(),
  description: Joi.string().optional(),
  serviceSpecializationId: Joi.number().optional(),
  email: Joi.string().optional(),
  addressId: Joi.number().optional(),
}).options({ allowUnknown: false });

exports.updateServiceProviderInterestValidation = Joi.object({
  id: Joi.number().integer().required(),
  approvalStatus: Joi.valid(...Object.values(approval_status_enums)).optional(),
  rejectionReason: Joi.string().optional(),
}).options({ allowUnknown: false });

exports.modifyApprovalStatusServiceProvider = Joi.object({
  id: Joi.number().integer().required(),
  approvalStatus: Joi.valid(...Object.values(approval_status_enums)).required(),
  rejectionReason: Joi.string().optional(),
}).options({ allowUnknown: false });
