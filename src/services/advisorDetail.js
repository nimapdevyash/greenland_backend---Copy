const commonFunctions = require("../../utils/commonFunctions");
const { InternalServerError, BadRequestError } = require("../../utils/customError");
const { SuccessMesage, ErrorMessage } = require("../../utils/responseMessages");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");
const message = "Advisor Detail";

exports.insertAdvisorDetail = async(id, body) => {
    const result = await commonFunctions.create(db.advisorDetail, body);
    if(!result){
        throw new InternalServerError();
    };
    await commonFunctions.update(db.customer, { id }, { advisorDetailId: result.id });
    return handleSuccess(SuccessMesage.CREATED(message), result);
};

exports.modifyAdvisorDetail = async(id, body) => {
    const result = await commonFunctions.update(db.advisorDetail, body, { id });
    if(result[0] === 0){
        throw new BadRequestError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);
    };
    return handleSuccess(SuccessMesage.UPDATED(message));
};

exports.fetchAdvisorDetail = async({page = 1, limit = 10}) => {
    const result = await commonFunctions.findAll(db.advisorDetail, {
        ...commonFunctions.getPagination({page, limit}),
    });
    commonFunctions.dataNotFound({ data: result.count, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});
    return handleSuccess(SuccessMesage.FETCHED(message), commonFunctions.paginatedResponse({ page, limit, totalCount:result.count, responses:result.rows}))
};

exports.fetchAdvisorDetailById = async(id) => {
    const result = await commonFunctions.findByPk(db.advisorDetail, id);
    if(!result){
        throw new BadRequestError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);
    };
    return handleSuccess(SuccessMesage.FETCHED(message), result);
};

exports.removeAdvisorDetailById = async(id) => {
    const result = await commonFunctions.destroy(db.advisorDetail, { id });
    if(!result){
        throw new BadRequestError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);
    };
    return handleSuccess(SuccessMesage.DELETED(message));
};

exports.fetchMyAdvisorDetail = async(id) => {
    const result = await commonFunctions.findByPk(db.customer, id, {
        include: [
            {
                model: db.advisorDetail,
                as: "advisorDetail",
                attributes: ["name","contactNo","experience"],
                required: true
            }
        ],
        attributes: ["id"],
        raw: false
    });

    commonFunctions.dataNotFound({ data: result, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

    return handleSuccess(SuccessMesage.FETCHED(message), result);
};
