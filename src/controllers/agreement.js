const response = require("../../utils/response");
const { createAgreement, fetchAgreementById, fetchAgreement, modifyAgreementById, removeAgreementById } = require("../services/agreement");

exports.createAgreement = async(req, res) => {
    const result = await createAgreement(req.params.id);
    return response.created(res, result);
};

exports.fetchAgreement = async(req, res) => {
    const result = await fetchAgreement(req.query);
    return response.ok(res, result);
};

exports.fetchAgreementById = async(req, res) => {
    const result = await fetchAgreementById(req.params.id);
    return response.ok(res, result);
};

exports.modifyAgreementById = async(req, res) => {
    const result = await modifyAgreementById(req.params.id, req.body);
    return response.ok(res, result);
};

exports.removeAgreementById = async(req, res) => {
    const result = await removeAgreementById(req.params.id);
    return response.ok(res, result);
};