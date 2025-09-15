const response = require("../../utils/response");
const {
  addAppSetting,
  getAppSettingByName,
  getAppsettingById,
  listAppSettings,
  removeSettingById,
  updateAppSettingById,
} = require("../services/appSettings");

exports.addAppSetting = async (req, res) => {
  const result = await addAppSetting({...req.body , userId: req.userData.id});
  return response.created(res, result);
};

exports.listAppSettings = async (req, res) => {
  const result = await listAppSettings(req.query);
  return response.ok(res, result);
};

exports.getAppsettingById = async (req, res) => {
  const result = await getAppsettingById(req.params);
  return response.ok(res, result);
};

exports.getAppSettingByName = async (req, res) => {
  const result = await getAppSettingByName(req.params);
  return response.ok(res, result);
};

exports.updateAppSettingById = async (req, res) => {
  const id = req.params.id;
  const updateBody = req.body;
  const result = await updateAppSettingById(id, updateBody);
  return response.ok(res, result);
};

exports.removeSettingById = async (req, res) => {
  const result = await removeSettingById(req.params);
  return response.ok(res, result);
};
