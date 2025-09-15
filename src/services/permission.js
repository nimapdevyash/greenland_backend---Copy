 
/* eslint-disable max-len */
const handleSuccess = require('../../utils/successHandler'); 
const commonFunctions = require('../../utils/commonFunctions');
const { Op } = require('sequelize');
const db = require('../models');
const { ErrorMessage, SuccessMesage } = require('../../utils/responseMessages');

exports.createPermission = async(permissionData) => { 
  const addedPermission = await commonFunctions.create(db.permission, permissionData);
  commonFunctions.dataNotFound({data: addedPermission , message: ErrorMessage.GENERAL_ERROR.SERVER_ERROR.message});
  
  return handleSuccess(SuccessMesage.CREATED("Permission")); 
}; 

exports.fetchPermissionDetails = async(query) => { 
  const { fetchAll } = query;
  let page = Number(query.page) || 1;
  let limit = Number(query.limit) || 10;
  const search = query.search || '';
  let options = {};
  
  options.condition = { 
    ...(search && {
      [Op.or] : [
        { actionName : { [Op.iLike]: `%${search}%` } },
        { description : { [Op.iLike]: `%${search}%` } },
        { method : { [Op.iLike]: `%${search}%` } },
      ],
    }),
  };

  options = {...options , ...commonFunctions.getPagination({page , limit})};
  options.attributes = ['id', 'actionName', 'description', 'baseUrl', 'path', 'method', 'createdAt', 'updatedAt'];

  if(fetchAll === 'true') {
    delete options.limit;
    delete options.offset;
    options.attributes = ['id', 'actionName', 'description'];
  }
  const permissionRecords = await commonFunctions.findAll(db.permission, options);
  commonFunctions.dataNotFound({data: permissionRecords.count , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

  return handleSuccess(SuccessMesage.FETCHED("Permission"), permissionRecords); 
}; 

exports.fetchPermissionById = async(id) => { 
  const permissionRecord = await commonFunctions.findOne(db.permission,{ condition: { id } });
  commonFunctions.dataNotFound({data: permissionRecord , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});
  return handleSuccess(SuccessMesage.FETCHED("Permissioin"), permissionRecord); 
}; 

exports.updatePermissionById = async( id, updateData ) => { 
  const permissionExist = await commonFunctions.findOne(db.permission, { condition : { id } });
  commonFunctions.dataNotFound({data: permissionExist , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  const updateRecord = await commonFunctions.update(db.permission, { id }, updateData , {individualHooks: true});
  commonFunctions.dataNotFound({data: updateRecord[0] , message: ErrorMessage.GENERAL_ERROR.SERVER_ERROR.message});

  return handleSuccess(SuccessMesage.UPDATED("Permission")); 
}; 

exports.deletePermissionById = async(id) => { 

  const removedPermission = await commonFunctions.destroy(db.permission, { id });  
  commonFunctions.dataNotFound({data: removedPermission , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});
  return handleSuccess(SuccessMesage.DELETED("Permission")); 
}; 
