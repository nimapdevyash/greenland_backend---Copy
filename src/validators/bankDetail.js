const Joi = require("joi");


exports.addBankDetails = Joi.object({
    accountHolderName: Joi.string().required(),
    bankName: Joi.string().required(),
    accountNo: Joi.string().required(),
    bankCode: Joi.string().optional(),
}).options({allowUnknown: false});


exports.updateBankDetails = Joi.object({
    id: Joi.number().required(),
    accountHolderName: Joi.string().optional(),
    bankName: Joi.string().optional(),
    accountNo: Joi.string().optional(),
    bankCode: Joi.string().optional(),
}).options({allowUnknown: false});
