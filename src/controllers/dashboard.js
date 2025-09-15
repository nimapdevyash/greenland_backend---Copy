const response = require("../../utils/response");
const { fetchTotalUsers, fetchTotalServices, fetchTotalProperties, fetchTotalSubscribedUsers, fetchTotalRevenue, fetchMostUsedServices, fetchTopSellers, fetchSalesOverview } = require("../services/dashboard");

exports.fetchTotalUsers = async(req, res) => {
    const result = await fetchTotalUsers(req.query);
    return response.ok(res, result);
};
exports.fetchTotalServices = async(req, res) => {
    const result = await fetchTotalServices(req.query);
    return response.ok(res, result);
};

exports.fetchTotalProperties = async(req ,res) => {
    const result = await fetchTotalProperties(req.query);
    return response.ok(res, result);
};

exports.fetchTotalSubscribedUsers = async(req, res) => {
    const result = await fetchTotalSubscribedUsers(req.query);
    return response.ok(res, result);
};

exports.fetchTotalRevenue = async(req, res) => {
    const result = await fetchTotalRevenue(req.query);
    return response.ok(res, result);
};

exports.fetchMostUsedServices = async(req, res) => {
    const result = await fetchMostUsedServices(req.query);
    return response.ok(res, result);
};

exports.fetchTopSellers = async(req, res) => {
    const result = await fetchTopSellers(req.query);
    return response.ok(res, result);
};

exports.fetchSalesOverview = async (req, res) => {
    const result = await fetchSalesOverview(req.query);
    return response.ok(res, result);
};