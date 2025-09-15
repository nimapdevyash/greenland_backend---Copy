const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const models = require("../models");
const { InternalServerError, BadRequestError } = require('../../utils/customError');
const {ErrorMessage, SuccessMesage} = require("../../utils/responseMessages");

exports.addAppSetting = async ({name , value , userId}) => {

  const settingRecord = await commonFunctions.findOne(models.appSettings, { condition: { name } });
  commonFunctions.dataAlreadyExists({ data: settingRecord, message: "Name is already Taken" });

  const addedSettingRecord = await commonFunctions.create(models.appSettings, { updatedBy: userId, value, name });

  if (!addedSettingRecord) throw new InternalServerError();
  return handleSuccess(SuccessMesage.CREATED(name));
};

exports.listAppSettings = async (query) => {
  
    let page = Number(query.page) || 1;
    let limit = Number(query.limit) || 10; 

  const settingRecords = await commonFunctions.findAll(models.appSettings, {
    ...commonFunctions.getPagination({
      page,
      limit,
    }),
  }); 
  commonFunctions.dataNotFound({ data: settingRecords, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess( SuccessMesage.FETCHED("App Settings"), settingRecords);
};

exports.getAppsettingById = async ({ id }) => {
  const settingRecord = await commonFunctions.findByPk(models.appSettings, id);
  commonFunctions.dataNotFound({ data: settingRecord, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(SuccessMesage.FETCHED("App Settings"), settingRecord);
};

exports.getAppSettingByName = async ({ name }) => {
  const settingRecord = await commonFunctions.findOne(models.appSettings, {name});
  commonFunctions.dataNotFound({ data: settingRecord, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(SuccessMesage.FETCHED("App Settings"), settingRecord);
};

exports.updateAppSettingById = async (id, updateBody) => {
    const updatedSetting = await commonFunctions.update(models.appSettings, { id }, updateBody);

    if(!updatedSetting[0]) throw new BadRequestError(`App Setting with id ${id} not found`);
    return handleSuccess(SuccessMesage.UPDATED("App Settings"));
};

exports.removeSettingById = async ({id}) => {
  const removedSetting = await commonFunctions.destroy(models.appSettings, { id, });
  commonFunctions.dataNotFound({ data: removedSetting, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess("Setting deleted successfully");
};