const response = require("../../utils/response");
const { fetchAllSubscription, fetchSubscriptionById, modifySubscriptionById, removeSubscriptionById, fetchMySubscription, createSubscription } = require("../services/subscription");

exports.fetchAllSubscription = async (req, res) => {
    const result = await fetchAllSubscription(req.query);
    return response.ok(res, result);
};

exports.fetchSubscriptionById = async (req, res) => {
    const result = await fetchSubscriptionById(req.params.id);
    return response.ok(res, result);
};

exports.modifySubscriptionById = async (req, res) => {
    const result = await modifySubscriptionById(req.params.id, req.body);
    return response.ok(res, result);
};

exports.removeSubscriptionById = async (req, res) => {
    const result = await removeSubscriptionById(req.params.id);
    return response.ok(res, result);
};

exports.createSubscription = async(req, res) => {
    const result = await createSubscription(req.body, req.userData.id);
    return response.ok(res, result);
};

exports.fetchMySubscription = async(req, res) => {
    const result = await fetchMySubscription(req.query, req.userData.id);
    return response.ok(res, result);
};
