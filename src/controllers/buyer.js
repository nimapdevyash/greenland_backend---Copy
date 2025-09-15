const response = require("../../utils/response");
const { fetchMyInterestedProperties, fetchInterestedProperties, fetchInterestedPropertiesById, insertPropertyInterest, modifyPropertyInterest, removePropertyInterest, sellProspectDownload, fetchMyInterestedServices, insertServiceInterest } = require("../services/buyer");

exports.fetchMyInterestedProperties = async (req, res) => {
    const result = await fetchMyInterestedProperties(req.userData.id, req.query);
    return response.ok(res, result);
};

exports.fetchMyInterestedServices = async (req, res) => {
    const result = await fetchMyInterestedServices(req.userData.id, req.query);
    return response.ok(res, result);
};

exports.fetchInterestedProperties = async (req, res) => {
    const result = await fetchInterestedProperties(req.query);
    return response.ok(res, result);
};

exports.fetchInterestedPropertiesById = async (req,res) => {
    const result = await fetchInterestedPropertiesById(req.params.id);
    return response.ok(res, result);
};

exports.insertPropertyInterest = async (req, res) => {
    const result = await insertPropertyInterest(req.params.id,req.body ,req.userData.id);
    return response.created(res, result);
};

exports.modifyPropertyInterest = async (req, res) => {
    const result = await modifyPropertyInterest(req.params.id, req.body);
    return response.ok(res, result);
};

exports.removePropertyInterest = async (req, res) => {
    const result = await removePropertyInterest(req.params.id);
    return response.ok(res, result);
};

exports.sellProspectDownload = async(req, res) => {
    const result = await sellProspectDownload(req.userData.id,req.body.propertyId);
    return response.ok(res, result);
};

exports.insertServiceInterest = async (req, res) => {
    const result = await insertServiceInterest(req.params.id ,req.userData.id);
    return response.created(res, result);
};