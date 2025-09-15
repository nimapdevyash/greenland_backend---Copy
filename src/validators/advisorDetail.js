const Joi = require("joi");


exports.addAdvisorDetails = Joi.object({
    name: Joi.string().required(),
    contactNo: Joi.string().optional(),
    experience: Joi.number().min(1).required(),
}).options({allowUnknown: false});

exports.updateAdvisorDetails = Joi.object({
    id: Joi.number().required(),
    name: Joi.string().optional(),
    contactNo: Joi.string().optional(),
    experience: Joi.number().min(1).optional(),
}).options({allowUnknown: false});
