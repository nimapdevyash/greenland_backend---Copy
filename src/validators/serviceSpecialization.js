const Joi = require("joi");

exports.addServiceSpecializationValidation = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    serviceId: Joi.number().required(),
}).options({allowUnknown: false});


exports.updateServiceSpecializationValidation = Joi.object({
    id: Joi.number().min(1).required(),
    serviceId: Joi.number().min(1).optional(),
    name : Joi.string().optional(),
    description: Joi.string().optional()
}).options({allowUnknown: false});


