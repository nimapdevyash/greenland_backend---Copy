const response = require("../../utils/response");
const { fetchServiceProviderSubscribers, fetchSellerSubscribers } = require("../services/subscriber");

exports.fetchSellerSubscribers = async (req, res) => {
    const result = await fetchSellerSubscribers(req.query);
    return response.ok(res, result);
};

exports.fetchServiceProviderSubscribers = async (req, res) => {
    const result = await fetchServiceProviderSubscribers(req.query);
    return response.ok(res, result);
};