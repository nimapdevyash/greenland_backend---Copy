const response = require("../../utils/response");
const { fetchMyOrders, fetchOrders, fetchOrderById } = require("../services/order");

exports.fetchMyOrders = async(req, res) => {
    const result = await fetchMyOrders(req.query, req.userData.id);
    return response.ok(res, result);
};

exports.fetchOrders = async(req, res) => {
    const result = await fetchOrders(req.query);
    return response.ok(res, result);
};


exports.fetchOrderById = async(req, res) => {
    const result = await fetchOrderById(req.params.id, req.query);
    return response.ok(res, result);
};