const response = require("../../utils/response");
const {
  addProperty,
  updatePropertyById,
  deletePropertyById,
  modifyPropertyImage,
  modifyPropertyListingStatus,
  approveRejectProperty,
  reviewPropertyPurchaseRequest,
  fetchInterestedBuyers,
  retriveMyProperty,
  suspendProperty,
  updateNegotiatedPrice,
  listPropertiesForUsers,
  listPropertiesForAdmin,
  retrivePropertyByIdForAdmin,
  retrivePropertyByIdForUsers,
  haveAUserShownInterest
} = require("../services/property");

exports.insertProperty = async (req, res) => {
  const result = await addProperty({...req.body , ownerId: req.userData.id , uploadedFiles: req.uploadedFiles});
  return response.created(res, result);
};

exports.fetchPropertyListForAdmin = async (req, res) => {
  const result = await listPropertiesForAdmin({...req.query , ...req.userData});
  return response.ok(res, result);
};

exports.fetchPropertyListForUsers = async (req, res) => {
  const result = await listPropertiesForUsers({...req.query , ...req.userData});
  return response.ok(res, result);
};

exports.fetchPropertyByIdForAdmin = async (req, res) => {
  const result = await retrivePropertyByIdForAdmin(req.params);
  return response.ok(res, result);
};

exports.fetchPropertyByIdForUser = async (req, res) => {
  const result = await retrivePropertyByIdForUsers(req.params);
  return response.ok(res, result);
};


exports.checkIfUserHasShownInterestInAProperty = async (req, res) => {
  const result = await haveAUserShownInterest({propertyId: req.params.id , userId: req.userData.id});
  return response.ok(res, result);
};

exports.updatePropertyById = async (req, res) => {
  const result = await updatePropertyById(req.params.id, req.body);
  return response.ok(res, result);
};

exports.deletePropertyById = async (req, res) => {
  const result = await deletePropertyById(req.params);
  return response.ok(res, result);
};

exports.updateImage = async (req, res) => {
  const result = await modifyPropertyImage({id : req.params.id ,...req.body , uploadedFiles: req.uploadedFiles?.files});
  return response.ok(res, result);
};

exports.updateListingStatus = async (req, res) => {
  const result = await modifyPropertyListingStatus({id : req.params.id , ...req.body});
  return response.ok(res, result);
};

exports.approveRejectProperty = async (req, res) => {
  const result = await approveRejectProperty({id : req.params.id , ...req.body});
  return response.ok(res, result);
};

exports.fetchInterestedBuyers = async (req, res) => {
  const result = await fetchInterestedBuyers({ ...req.query , sellerId: req.userData.id});
  return response.ok(res, result);
};

exports.reviewPropertyPurchaseRequest = async (req, res) => {
  const result = await reviewPropertyPurchaseRequest({ ...req.params, ...req.body, userId: req.userData.id });
  return response.ok(res, result);
};

exports.fetchMyPropertyList = async (req, res) => {
  const result = await retriveMyProperty({...req.query, ownerId: req.userData.id});
  return response.ok(res, result);
};

exports.suspendProperty = async (req, res) => {
  const result = await suspendProperty({...req.params , ...req.body});
  return response.ok(res, result);
};

exports.updateNegotiatedPrice = async (req, res) => {
  const result = await updateNegotiatedPrice({...req.params , ...req.body , userId: req.userData.id});
  return response.ok(res, result);
};