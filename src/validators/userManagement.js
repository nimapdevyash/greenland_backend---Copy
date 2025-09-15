
const Joi = require("joi");
const { account_status_enums } = require("../../utils/enums");

exports.customerAccountStatusChangeValidation = Joi.object({
  id: Joi.number().min(1).required(),
  status: Joi.valid(...Object.values(account_status_enums)).required(),
  suspensionReason: Joi.string().optional()
}).options({ allowUnknown: false });