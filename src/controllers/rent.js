const response = require("../../utils/response");
const { fetchRentals, insertInterestedRentals, fetchMyInterestedRentals, removeRentalInterestById, modifyRentalInterestById, fetchRentalStatusByPropertyId } = require("../services/rent");

exports.fetchRentals = async (req, res) => {
    const result = await fetchRentals(req.query);
    return response.ok(res, result);
};

exports.fetchRentalStatusByPropertyId = async(req, res) => {
    const result = await fetchRentalStatusByPropertyId(req.params.id);
    return response.ok(res, result);
};

exports.fetchMyInterestedRentals = async(req, res) => {
    const result = await fetchMyInterestedRentals(req.userData.id,req.query);
    return response.ok(res, result);
};

exports.insertInterestedRentals = async(req, res) => {
    const result = await insertInterestedRentals(req.params.id, req.userData.id, req.body);
    return response.created(res, result);
};

exports.modifyRentalInterestById = async(req, res) => {
    const result = await modifyRentalInterestById(req.params.id,req.body ,req.userData.id);
    return response.ok(res, result);
};

exports.removeRentalInterestById = async (req, res) => {
    const result = await removeRentalInterestById(req.params.id);
    return response.ok(res, result);
};