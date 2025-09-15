const Joi = require("joi");
const allowedTypes = ["subscription","service"]

exports.addTempOrderValidation = Joi.object({
    type: Joi.string().valid(...allowedTypes).required(),
    subscriptionPlanId: Joi.number().min(1).optional(),
    serviceId: Joi.number().min(1).optional(),
    serviceInterestId: Joi.number().min(1).optional(),
}).options({allowUnknown: false});