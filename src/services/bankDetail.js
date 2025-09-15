const commonFunctions = require("../../utils/commonFunctions");
const { InternalServerError, BadRequestError } = require("../../utils/customError");
const { SuccessMesage, ErrorMessage } = require("../../utils/responseMessages");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");
const message = "Bank Detail";

exports.insertBankDetail = async(id, body) => {
    const result = await commonFunctions.create(db.bankDetail, body);
    if(!result){
        throw new InternalServerError();
    };
    await commonFunctions.update(db.customer, {id}, { bankDetailId: result.id });
    return handleSuccess(SuccessMesage.CREATED(message), result);
};

exports.modifyBankDetail = async(id, body) => {
    const result = await commonFunctions.update(db.bankDetail, body, { id });
    if(result[0] === 0){
        throw new BadRequestError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);
    };
    return handleSuccess(SuccessMesage.UPDATED(message));
};

exports.fetchBankDetail = async({page = 1, limit = 10}) => {
    const result = await commonFunctions.findAll(db.bankDetail, {
        ...commonFunctions.getPagination({page, limit}),
    });
    commonFunctions.dataNotFound({ data: result.count, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});
    return handleSuccess(SuccessMesage.FETCHED(message), commonFunctions.paginatedResponse({ page, limit, totalCount:result.count, responses:result.rows}))
};

exports.fetchBankDetailById = async(id) => {
    const result = await commonFunctions.findByPk(db.bankDetail, id);
    if(!result){
        throw new BadRequestError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);
    };
    return handleSuccess(SuccessMesage.FETCHED(message), result);
};

exports.removeBankDetailById = async(id) => {
    const result = await commonFunctions.destroy(db.bankDetail, { id });
    if(!result){
        throw new BadRequestError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);
    };
    return handleSuccess(SuccessMesage.DELETED(message));
};

exports.fetchMyBankDetail = async(id) => {
    const result = await commonFunctions.findByPk(db.customer, id, {
        include: [
            {
                model: db.bankDetail,
                as: "bankDetail",
                attributes: ["accountHolderName","bankName","accountNo","bankCode"],
                required:true,
            }
        ],
        attributes: ["id"],
        raw: false,
    } );

    commonFunctions.dataNotFound({ data: result, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

    return handleSuccess(SuccessMesage.FETCHED(message), result);
};