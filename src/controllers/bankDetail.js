const response = require("../../utils/response");
const { insertBankDetail, modifyBankDetail, fetchBankDetail, fetchBankDetailById, removeBankDetailById, fetchMyBankDetail } = require("../services/bankDetail");

exports.insertBankDetail = async(req, res) => {
    const result = await insertBankDetail(req.userData.id, req.body);
    return response.created(res, result);
};

exports.modifyBankDetail = async(req, res) => {
    const result = await modifyBankDetail(req.params.id, req.body);
    return response.ok(res, result);
};

exports.fetchBankDetail = async(req, res) => {
    const result = await fetchBankDetail(req.query);
    return response.ok(res, result);
};

exports.fetchMyBankDetail = async(req, res) => {
    const result = await fetchMyBankDetail(req.userData.id);
    return response.ok(res, result);
}

exports.fetchBankDetailById = async(req, res) => {
    const result = await fetchBankDetailById(req.params.id);
    return response.ok(res, result);
};

exports.removeBankDetailById = async(req, res) => {
    const result = await removeBankDetailById(req.params.id);
    return response.ok(res, result);
};

