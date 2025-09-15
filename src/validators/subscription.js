const Joi = require("joi");
const validStatus = ["active", "expired", "cancelled"];

exports.addSubscriptionValidation = Joi.object({
    subscriptionPlanId: Joi.number().required(),
}).options({allowUnknown: false});


exports.updateSubscriptionValidation = Joi.object({
    id: Joi.number().required(),
    status: Joi.valid(...validStatus).required(),
}).options({allowUnknown: false});
