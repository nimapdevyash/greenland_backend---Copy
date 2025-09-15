/* eslint-disable max-len */
const customerService = require("../services/customer");
const response = require("../../utils/response");

exports.createUser = async (req, res) => {
  const result = await customerService.createUser(req.body);
  return response.created(res, result);
};

exports.registerUser = async (req, res) => {
  const result = await customerService.registerUser(req.body);
  return response.created(res, result);
};

exports.updateCustomer = async (req, res) => {
  const result = await customerService.updateUser(req.userData.id,req.body);
  return response.created(res, result);
};

exports.updateUser = async (req, res) => {
  const id = req.params.id;
  const result = await customerService.updateUser(id, req.body);
  return response.created(res, result);
};

exports.listUsers = async (req, res) => {
  const result = await customerService.listUsers(req.query);
  return response.ok(res, result);
};

exports.getUserById = async (req, res) => {
  const id = req.params.id;
  const result = await customerService.getUserById(id);
  return response.ok(res, result);
};

exports.removeUser = async (req, res) => {
  const result = await customerService.removeUser(req.params);
  return response.ok(res, result);
};

exports.fetchCustomerDetail =  async(req, res) => {
  const result = await customerService.getUserById(req.userData.id);
  return response.ok(res, result);
};