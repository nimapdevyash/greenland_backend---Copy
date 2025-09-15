const Joi = require("joi");

exports.addServiceValidation = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
}).options({allowUnknown: false});


exports.updateServiceValidation = Joi.object({
    id: Joi.number().required(),
    serviceId: Joi.number().min(1).required(),
    name : Joi.string().optional(),
    description: Joi.string().optional()
}).options({allowUnknown: false});


exports.serviceIDValidation = Joi.object({
    serviceId: Joi.string().required(),
}).options({allowUnknown: false});