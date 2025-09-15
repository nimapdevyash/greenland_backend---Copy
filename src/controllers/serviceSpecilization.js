const response = require("../../utils/response");
const {
  fetchServiceSpecializationByServiceId,
  removeServiceSpecializationById,
  modifyServiceSpecializationById,
  fetchServiceSpecializationById,
  fetchServiceSpecialization,
  createServiceSpecialization,
} = require("../services/serviceSpecialization");

exports.createServiceSpecialization = async (req, res) => {
  const result = await createServiceSpecialization(req.body);
  return response.created(res, result);
};

exports.fetchServiceSpecialization = async (req, res) => {
  const result = await fetchServiceSpecialization(req.query);
  return response.ok(res, result);
};

exports.fetchServiceSpecializationById = async (req, res) => {
  const result = await fetchServiceSpecializationById(req.params.id);
  return response.ok(res, result);
};

exports.modifyServiceSpecializationById = async (req, res) => {
  const result = await modifyServiceSpecializationById(req.params.id);
  return response.ok(res, result);
};

exports.removeServiceSpecializationById = async (req, res) => {
  const result = await removeServiceSpecializationById(req.params.id);
  return response.ok(res, result);
};

exports.fetchServiceSpecializationByServiceId = async (req, res) => {
  const result = await fetchServiceSpecializationByServiceId(
    req.params.id,
    req.query
  );
  return response.ok(res, result);
};
