const Joi = require("joi");
const validTypes = ['initiated','sign-in-process','ready-for-approval','approved','rejected'];


exports.updateAgreementValidation = Joi.object({
    id: Joi.number().required(),
    documentId: Joi.number(),
    rejectionReason: Joi.string(),
    status: Joi.valid(...validTypes),
    payment: Joi.number(),
}).options({allowUnknown: false});
