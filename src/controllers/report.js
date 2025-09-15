
const response = require("../../utils/response");
const { addReport, updateReport, deleteReport, getReportById, listReports } = require("../services/report");

exports.addReport = async (req, res) => {
    const result = await addReport({...req.body , reporterId: req.userData.id});
    return response.created(res, result);
};

exports.updateReport = async (req, res) => {
    const result = await updateReport({...req.body , reportId: req.params.id});
    return response.ok(res, result);
};

exports.deleteReportById = async (req, res) => {
    const result = await deleteReport(req.params);
    return response.ok(res, result);
};

exports.listReports = async (req, res) => {
    const result = await listReports(req.query);
    return response.ok(res, result);
};

exports.getReportById = async (req, res) => {
    const result = await getReportById(req.params);
    return response.ok(res, result);
};