/* eslint-disable max-len */
const userService = require("../services/user.service");
const response = require("../../utils/response");
const { createUserValidation } = require("../validators/user.validator");

exports.createUser = async (req, res) => {
  await createUserValidation.validateAsync(req.body);
  const result = await userService.createUser(req.body);
  return response.created(res, result);
};

exports.retrieveUser = async (req, res) => {
  const result = await fetchUserDetails(req.query);
  return response.ok(res, result);
};

exports.retrieveUserById = async (req, res) => {
  const { id } = req.params;
  const result = await fetchUserById(id);
  return response.ok(res, result);
};

exports.modifyUser = async (req, res) => {
  const { id } = req.params;
  const updateBody = req.body;
  const result = await updateUserById(id, updateBody);
  return response.ok(res, result);
};

exports.removeUser = async (req, res) => {
  const { id } = req.params;
  const result = await deleteUserById(id);
  return response.ok(res, result);
};
