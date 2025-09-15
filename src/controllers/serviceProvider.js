/* eslint-disable max-len */
const {
createProviderRegistration,
getProviderById,
listProviders,
removeProviderById,
updateProvider,
modifyServiceProviderMedias,
fetchServiceInterest,
modifyServiceInterest,
fetchServiceInterestById,
markCompleteServiceInterest,
fetchMyServices,
fetchServiceInterestByServiceId,
modifyServiceProviderApprovalStatus,
suspendServiceProvider
} = require("../services/serviceProvider");
const response = require("../../utils/response");

exports.addServiceProvider = async (req, res) => {
  req.body.providerId  = req.userData.id;
  const result = await createProviderRegistration(req.body, req.uploadedFiles);
  return response.created(res, result);
};

exports.updateServiceProvider = async (req, res) => {
  const result = await updateProvider(req.body, req.params.id);
  return response.ok(res, result);
};

exports.listServiceProviders = async (req, res) => {
  const result = await listProviders(req.query);
  return response.ok(res, result);
};

exports.fetchMyservices = async (req, res) => {
  const result = await fetchMyServices({...req.query , userId : req.userData.id});
  return response.ok(res, result);
};

exports.getServiceProviderById = async (req, res) => {
  const result = await getProviderById(req.params);
  return response.ok(res, result);
};

exports.removeServiceProvider = async (req, res) => {
  const result = await removeProviderById(req.params);
  return response.ok(res, result);
};

exports.modifyServiceProviderMedia = async(req, res) => {
  const result = await modifyServiceProviderMedias({serviceProviderId: req.params.id, ...req.body, uploadedFiles: req.uploadedFiles});
  return response.created(res, result);
};

exports.fetchServiceInterest = async (req, res) => {
  const result = await fetchServiceInterest(req.query);
  return response.ok(res, result);
};

exports.modifyServiceInterest = async (req, res) => {
  const result = await modifyServiceInterest(req.params.id, req.body);
  return response.ok(res, result);
};

exports.fetchServiceInterestById = async (req, res) => {
  const result = await fetchServiceInterestById(req.params.id);
  return response.ok(res, result);
};

exports.markCompleteServiceInterest = async (req, res) => {
  const result = await markCompleteServiceInterest(req.params.id);
  return response.ok(res, result);
};

exports.fetchServiceInterestByServiceId = async (req, res) => {
  const result = await fetchServiceInterestByServiceId(req.params.id, req.query);
  return response.ok(res, result);

};

exports.modifyServiceProviderApprovalStatus = async (req, res) => {
  const result = await modifyServiceProviderApprovalStatus(req.params.id, {...req.body,actionBy: req.userData.id});
  return response.ok(res, result);
};

exports.suspendServiceProvider = async (req, res) => {
  const result = await suspendServiceProvider({...req.params , ...req.body});
  return response.ok(res, result);
};