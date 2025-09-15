const db = require('../models'); 
const { Op } = require('sequelize');
const { InternalServerError, NoDataFoundError, BadRequestError } = require('../../utils/customError'); 
const handleSuccess = require('../../utils/successHandler'); 
const commonFunctions = require('../../utils/commonFunctions');
const { ErrorMessage, SuccessMesage } = require('../../utils/responseMessages');

exports.createLanguage = async(languageData) => { 
    const languageCreated = await commonFunctions.create(db.language, languageData);
    if(!languageCreated){
        throw new InternalServerError();
    }

    return handleSuccess("Language Created Successfully".message);
}; 

exports.fetchLanguages = async(query) => { 
    let page = Number(query.page) || 1;
    let limit = Number(query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = query.search || '';
    let options = {};
    
    options.condition = { 
        ...(search && {
        [Op.or] : [
            { name : { [Op.iLike]: `%${search}%` } },
        ],
        }),
    };
    options.offset = offset;
    options.limit = limit;

    const languageRecords = await commonFunctions.findAll(db.language, options);
    if(languageRecords.rows.length === 0){
        throw new NoDataFoundError();
    }
    return handleSuccess("Language Fetched Successfully", languageRecords); 
}; 

exports.fetchLanguageById = async(id) => { 
    const languageDetail = await commonFunctions.findByPk(db.language, id);

    return handleSuccess("Language Fetched Successfully", languageDetail);
}; 

exports.updateLanguageById = async(id, updateBody) => { 
  const languageExist = await commonFunctions.findByPk(db.language, id);
  if(!languageExist){
    throw new BadRequestError(`Language with id ${id} not exist`);
  }

  const updateLanguage = await commonFunctions.update(db.language, { id }, updateBody); 

  if (updateLanguage[0] !== 1) { 
    throw new InternalServerError(ErrorMessage.GENERAL_ERROR.SERVER_ERROR.message); 
  } 
  return handleSuccess("Language Modification Successfully".message);
}; 

exports.deleteLanguageById = async(id) => { 
  
  const removeLanguage = await commonFunctions.destroy(db.language, { id });
  if(!removeLanguage){
    throw new BadRequestError(`Language with id ${id} not found`);
  }

  return handleSuccess("Language Removed Successfully".message);
}; 