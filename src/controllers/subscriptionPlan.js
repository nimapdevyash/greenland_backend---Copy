const response = require("../../utils/response");
const { modifySubscriptionPlanById, removeSubscriptionPlanById, fetchSubscriptionPlanById, fetchSubscriptionPlan, createSubscriptionPlan, getHistoryOfSubscriptionPlan } = require("../services/subscriptionPlan");

exports.createSubscriptionPlan = async(req, res) => {
   const result = await createSubscriptionPlan(req.body);
   return response.created(res, result);
};

exports.fetchSubscriptionPlan = async(req, res) => {
   const result = await fetchSubscriptionPlan(req.query);
   return response.ok(res, result);
};

exports.fetchSubscriptionPlanById = async(req, res) => {
    const result = await fetchSubscriptionPlanById(req.params.id);
    return response.ok(res, result);
};


exports.modifySubscriptionPlanById = async(req, res) => {
    const result = await modifySubscriptionPlanById(req.params.id, req.body);
    return response.ok(res, result);
};

exports.removeSubscriptionPlanById = async(req, res) => {
    const result = await removeSubscriptionPlanById(req.params.id);
    return response.ok(res, result);
};

exports.getSubscriptionPlanHistoryById = async(req, res) => {
    const result = await getHistoryOfSubscriptionPlan({...req.params , ...req.query});
    return response.ok(res, result);
};