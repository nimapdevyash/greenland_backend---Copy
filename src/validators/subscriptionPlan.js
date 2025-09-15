const Joi = require("joi");
const { subscription_plan_type } = require("../../utils/enums");

exports.addSubscriptionPlanValidation = Joi.object({
    name: Joi.string().required(),
    duration: Joi.number().required(),
    amount: Joi.number().required(),
    type: Joi.valid(...Object.values(subscription_plan_type)),
    commissionRate: Joi.number().optional(),
}).options({allowUnknown: false});


exports.updateSubscriptionPlanValidation = Joi.object({
    id: Joi.number().required(),
    name: Joi.string(),
    duration: Joi.number(),
    amount: Joi.number(),
    type: Joi.valid(...Object.values(subscription_plan_type)),
    commissionRate: Joi.number().optional(),
}).options({allowUnknown: false});
