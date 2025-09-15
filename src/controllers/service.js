/* eslint-disable max-len */
const {
  addService,
  listServices,
  removeServiceById,
  updateService,
} = require("../services/service");
const response = require("../../utils/response");

exports.addService = async (req, res) => {
  const result = await addService({...req.body , createdBy: req.userData.id});
  return response.ok(res, result);
};

exports.updateServiceById = async (req, res) => {
  const result = await updateService(id, req.body);
  return response.ok(res, result);
};

exports.listServices = async (req, res) => {
  const result = await listServices(req.query);
  return response.ok(res, result);
};

exports.removeServiceById = async (req, res) => {
  const result = await removeServiceById(req.params);
  return response.ok(res, result);
};
