const response = require("../../utils/response");
const { fetchBuyerCustomers, fetchSellerCustomers, fetchServiceProviderCustomers, approveSuspendCustomerAccount } = require("../services/userManagement");

exports.fetchBuyerCustomers = async (req, res) => {
    const result = await fetchBuyerCustomers(req.query);
    return response.ok(res, result);
};

exports.fetchSellerCustomers = async (req, res) => {
    const result = await fetchSellerCustomers(req.query);
    return response.ok(res, result);
};

exports.fetchServiceProviderCustomers = async (req, res) => {
    const result = await fetchServiceProviderCustomers(req.query);
    return response.ok(res, result);
};

exports.ActiveOrSuspendCustomerAccount = async (req, res) => {
    const result = await approveSuspendCustomerAccount({customerId: req.params.id , ...req.body});
    return response.ok(res, result);
};