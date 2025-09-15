/* eslint-disable max-len */
const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const { SuccessMesage } = require("../../utils/responseMessages");
const db = require("../models");
const { ValidationError, InternalServerError, BadRequestError, NoDataFoundError } = require("../../utils/customError");

exports.createUser = async (userData) => {
  const userExist = await commonFunctions.findOne(db.customer, { condition: { email: userData.email } });
    if(userExist){
    if(userExist.isVerified){
      throw new ValidationError(`User with email ${userData.email} already exist`);
    }else{
      await commonFunctions.destroy(db.customer, { id: userExist.id }, true);
    }
  }

  const userCreated = await commonFunctions.create( db.customer, { email: userData.email, password: userData.password });
  if(!userCreated){
    throw new InternalServerError();
  }

  return handleSuccess(SuccessMesage.CREATED("User"), userCreated);
};

exports.registerUser = async (userData) => {
  const userExist = await commonFunctions.findByPk(db.customer, userData.userId);
  if(!userExist){
    throw new BadRequestError(`Please register your email first`);
  }

  // check if the email is verified or not
  const userEmailverification = await commonFunctions.findOne(db.otp, 
    { 
      condition: {
        recipientField: userExist.email,
        isVerified: true
      }
    } 
  )
  if(!userEmailverification){
    throw new BadRequestError(`Please verify your email`);
  }

  await commonFunctions.update(db.customer, { id: userData.userId }, userData);

  return handleSuccess("User registered successfully") ;
}

exports.updateUser = async (id, userData) => {
  const userExist = await commonFunctions.findByPk(db.customer, id);
  if(!userExist){
    throw new BadRequestError(`User with id ${id} not found`);
  }
  // check if there's language update if yes check if it is present in db
  if(userData.languageId){
    const languageExist = await commonFunctions.findByPk(db.language, userData.languageId);
    if(!languageExist){
      throw new BadRequestError(`Language with id ${userData.languageId} not found`);
    }
  };
  
  if(userData.email){
    const isEmailExist = await commonFunctions.findOne(db.otp, { condition: { recipientField: userData.email, isVerified: true } });
    if(isEmailExist){
        throw new BadRequestError(`This email is already Verified ${userData.email}`);
    };
    userData.emailVerified = false;
  };
  if(userData.mobile){
    const isMobileExist = await commonFunctions.findOne(db.otp, { condition: { recipientField: userData.mobile, isVerified: true } });
    if(isMobileExist){
        throw new BadRequestError(`This mobile is already Verified ${userData.mobile}`);
    };
    userData.mobileVerified = false;
  };

  if(!userData.mobileVerified && !userData.emailVerified){
    userData.isVerified = false;
  };
  const updateUser = await commonFunctions.update(db.customer, { id }, userData);
  if(updateUser[0] !== 1){
    throw new InternalServerError();
  }
  return handleSuccess(SuccessMesage.UPDATED("User"));
}

exports.listUsers = async (query) => {
  let page = Number(query.page) || 1;
  let limit = Number(query.limit) || 10;
  const offset = (page - 1) * limit;
  const options = {};

  options.include = [
    {
      model: db.language,
      attributes: ["name"],
      as: 'language'
    }
  ]
  options.attributes = { exclude: ["password", "updatedAt", "deletedAt"] };
  options.offset = offset;
  options.limit = limit;
  const userRecords = await commonFunctions.findAll( db.customer, options);
  if(userRecords.rows.length === 0){
    throw new NoDataFoundError("No users found");
  }

  return handleSuccess(SuccessMesage.FETCHED("Users") , userRecords)
}

exports.getUserById = async (id)  => {
  const options = {};

  options.include = [
    {
      model: db.language,
      as:"language",
      attributes: ["name"]
    }
  ]
  options.attributes = { exclude: ["password", "updatedAt", "deletedAt"] };
  const userRecord = await commonFunctions.findByPk(db.customer, id, options);
  if(!userRecord){
    throw new BadRequestError(`User with id ${id} not exist`);
  }
  return handleSuccess(SuccessMesage.FETCHED.message , userRecord);
}

exports.removeUser = async (id) => {
  const deleteUser = await commonFunctions.destroy(db.customer, id );
  if(!deleteUser){
    throw new BadRequestError(`User with id ${id} not exist`);
  }
  return handleSuccess(SuccessMesage.DELETED("User"));
}