const db = require('../models'); 
const { Op } = require('sequelize');
const { InternalServerError, BadRequestError } = require('../../utils/customError'); 
const handleSuccess = require('../../utils/successHandler'); 
const commonFunctions = require('../../utils/commonFunctions');
const { ErrorMessage, SuccessMesage } = require('../../utils/responseMessages');
const message = "Ammenity"

exports.addAmmenities = async(amenitiesData) => { 

  const amenitiesRecord = await commonFunctions.findOne(db.amenities , {condition: {name : amenitiesData.name}});
  commonFunctions.dataAlreadyExists({data: amenitiesRecord , message: `${amenitiesData.name} is already taken`});

  const amenity = await commonFunctions.create(db.amenities, amenitiesData);
  if(!amenity) throw new InternalServerError();

  return handleSuccess(SuccessMesage.CREATED(message) , amenity);
}; 

exports.listAmmenities = async (query) => {

  let {
    name,
    page = Number(query.page) || 1,
    limit = Number(query.limit) || 10,
  } = query;

  let condition = name && {name : {[Op.iLike] : `%${name}%`}};

  const amenitiesRecord = await commonFunctions.findAll(db.amenities, {
    condition,
    ...commonFunctions.getPagination({ limit, page }),
  });
  commonFunctions.dataNotFound({ data: amenitiesRecord.count, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(
    SuccessMesage.FETCHED(message),
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: amenitiesRecord.count,
      responses: amenitiesRecord.rows,
    })
  );
}; 

exports.fetchAmenityById = async({id}) => { 
    const amenitiesRecord = await commonFunctions.findByPk(db.amenities, id);
    commonFunctions.dataNotFound({data: amenitiesRecord , message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message});

    return handleSuccess(SuccessMesage.FETCHED(message), amenitiesRecord);
}; 

exports.fetchAmenityByName = async({name}) => { 
    const amenitiesRecord = await commonFunctions.findOne(db.amenities, {condition: {name}});
    commonFunctions.dataNotFound({data: amenitiesRecord , message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message});

    return handleSuccess(SuccessMesage.FETCHED(message), amenitiesRecord);
}; 

exports.updateAmenityById = async(id, updateBody) => { 

  const updatedAmenityRecord = await commonFunctions.update(db.amenities, { id }, updateBody); 
  if (updatedAmenityRecord[0]) throw new InternalServerError(ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message);  

  return handleSuccess(SuccessMesage.UPDATED(message));
}; 

exports.remvoeAmmenityById = async({id}) => { 
  
  const remvoedAmenityRecord = await commonFunctions.destroy(db.amenities, { id });
  if(!remvoedAmenityRecord) throw new BadRequestError(`Amenity with id ${id} not found`);

  return handleSuccess(SuccessMesage.DELETED(message));
}; 