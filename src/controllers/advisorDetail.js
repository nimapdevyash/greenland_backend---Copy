const response = require("../../utils/response");
const { insertAdvisorDetail, modifyAdvisorDetail, fetchAdvisorDetail, fetchAdvisorDetailById, removeAdvisorDetailById, fetchMyAdvisorDetail } = require("../services/advisorDetail");

exports.insertAdvisorDetail = async(req, res) => {
    const result = await insertAdvisorDetail(req.userData.id, req.body);
    return response.created(res, result);
};

exports.modifyAdvisorDetail = async(req, res) => {
    const result = await modifyAdvisorDetail(req.params.id, req.body);
    return response.ok(res, result);
};

exports.fetchAdvisorDetail = async(req, res) => {
    const result = await fetchAdvisorDetail(req.query);
    return response.ok(res, result);
};

exports.fetchMyAdvisorDetail = async(req, res) => {
    const result = await fetchMyAdvisorDetail(req.userData.id);
    return response.ok(res, result);
};

exports.fetchAdvisorDetailById = async(req, res) => {
    const result = await fetchAdvisorDetailById(req.params.id);
    return response.ok(res, result);
};

exports.removeAdvisorDetailById = async(req, res) => {
    const result = await removeAdvisorDetailById(req.params.id);
    return response.ok(res, result);
};

