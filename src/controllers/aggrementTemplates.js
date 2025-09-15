const response = require("../../utils/response");
const {
  addTemplate,
  getTemplateById,
  getTemplateByName,
  listTemplates,
  removeTemplateById,
  updateTemplateById,
} = require("../services/aggrementTemplates");

exports.addTemplate = async (req, res) => {
  const result = await addTemplate({...req.body , userId: req.userData.id});
  return response.created(res, result);
};

exports.listTemplates = async (req, res) => {
  const result = await listTemplates(req.query);
  return response.ok(res, result);
};

exports.getTemplateById = async (req, res) => {
  const result = await getTemplateById(req.params);
  return response.ok(res, result);
};

exports.getTemplateByName = async (req, res) => {
  const result = await getTemplateByName(req.params);
  return response.ok(res, result);
};

exports.updateTemplateById = async (req, res) => {
  const id = req.params.id;
  const updateBody = req.body;
  const result = await updateTemplateById(id, {updatedBy : req.userData.id , ...updateBody});
  return response.ok(res, result);
};

exports.removeTemplateById = async (req, res) => {
  const result = await removeTemplateById(req.params);
  return response.ok(res, result);
};
