/* eslint-disable max-len */
const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const {ErrorMessage, SuccessMesage } = require("../../utils/responseMessages");
const db = require("../models");

exports.addService = async (serviceData) => {

  const serviceRecord = await commonFunctions.findOne( db.service,{ condition: { name: serviceData.name } });
  commonFunctions.dataAlreadyExists({ data: serviceRecord, message: ErrorMessage.GENERAL_ERROR.DATA_ALREADY_EXISTS.message });

  const serviceCreated = await commonFunctions.create( db.service, serviceData);
  commonFunctions.dataNotFound({ data: serviceCreated, message: ErrorMessage.GENERAL_ERROR.SERVER_ERROR.message });

  return handleSuccess(SuccessMesage.CREATED("Service"));
};

exports.updateService = async (id, serviceData) => {

  const serviceRecord = await commonFunctions.findOne( db.service, { condition: { id } });
  commonFunctions.dataNotFound({ data: serviceRecord, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  const updatedServiceRecord = await commonFunctions.update(
    db.service,
    { id },
    { name: serviceData.name, description: serviceData.description }
  );
  commonFunctions.dataNotFound({ data: updatedServiceRecord, message: ErrorMessage.GENERAL_ERROR.SERVER_ERROR.message });

  return handleSuccess(SuccessMesage.UPDATED("Service"));
};

exports.listServices = async (paginateData) => {
    const serviceRecords = await commonFunctions.findAll(db.service , commonFunctions.getPagination(paginateData) );
    commonFunctions.dataNotFound({data: serviceRecords.count , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

    return handleSuccess(SuccessMesage.FETCHED("Services"), serviceRecords);
}

exports.removeServiceById = async ({serviceId}) => {
    
    const serviceRecord = await commonFunctions.findOne(db.service, { condition: { id: serviceId } });
    commonFunctions.dataNotFound({data: serviceRecord , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

    await commonFunctions.destroy(db.service, { id: serviceId });
    return handleSuccess(SuccessMesage.DELETED("Service"));
}