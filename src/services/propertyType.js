const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const db = require("../models");
const { InternalServerError, NoDataFoundError } = require('../../utils/customError');
const { ErrorMessage, SuccessMesage } = require("../../utils/responseMessages");
const message = "Property Type";

exports.addTypeProperty = async (propertyData) => {
  const insertPropertyType = await commonFunctions.create(db.propertyType, propertyData);
  if(!insertPropertyType) throw new InternalServerError();

  return handleSuccess(message);
};

exports.retrivePropertyType = async (query) => {
    let page = Number(query.page) || 1;
    let limit = Number(query.limit) || 10;
    const offset = (page - 1) * limit;
    const options = {};

    options.offset = offset;
    options.limit = limit;

    const propertyTypeRecords = await commonFunctions.findAll(db.propertyType, options);
    if(propertyTypeRecords.length === 0){
        throw new NoDataFoundError("No property types found");
    }

    return handleSuccess('Records fetched successfully', propertyTypeRecords);
};

exports.retrivePropertyTypeById = async ({id}) => {
    const propertyTypeRecord = await commonFunctions.findByPk(db.propertyType, id);
    commonFunctions.dataNotFound({data: propertyTypeRecord , message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message});

    return handleSuccess(SuccessMesage.FETCHED(message), propertyTypeRecord);
};

exports.updatePropertyTypeById = async (id, updateBody) => {
    const propertyTypeRecord = await commonFunctions.update(db.propertyType, { id }, updateBody);
    if(!propertyTypeRecord){
        throw new NoDataFoundError(`Property type with id ${id} not found`);
    }

    return handleSuccess('Record updated successfully');
};

exports.deletePropertyTypeById = async (id) => {
    const propertyTypeRecord = await commonFunctions.destroy(db.propertyType, { id });
    if(!propertyTypeRecord){
        throw new NoDataFoundError(`Property type with id ${id} not found`);
    }
    
    return handleSuccess('Record deleted successfully');
};