const Joi = require("joi");
const { furnished_type_enums, property_listing_type_enums, approval_status_enums, property_status_enums, property_purchase_request_status_enums } = require("../../utils/enums");
const { idValidation } = require("./commonValidators");

const amenitySchema = Joi.object({
  amenityId: Joi.number().integer().positive().required(),
  value: Joi.string().trim().min(1).optional(),
});

exports.addPropertyValidation = Joi.object({
  propertyName: Joi.string().trim().min(1).required(),
  propertyTypeId: Joi.number().integer().positive().required(),
  addressId: Joi.number().integer().positive().required(),
  price: Joi.number().positive().required(),
  maintenancePrice: Joi.number().positive().required(),
  furnishedType: Joi.string().valid(...Object.values(furnished_type_enums)).optional(),
  listingType: Joi.string().valid(...Object.values(property_listing_type_enums)).required(),
  carpetArea: Joi.number().positive().precision(2).optional(),
  age: Joi.date().optional(),

  availability: Joi.date().optional(),
  description: Joi.string().trim().min(1).optional(),
  rentPerMonth: Joi.number().positive().optional(),
  deposit: Joi.number().positive().optional(),
  rentDurationInMonts: Joi.number().positive().optional(),
  numberOfRooms: Joi.number().positive().optional(),
  numberOfBathrooms: Joi.number().positive().optional(),
  amenities: Joi.array().items(amenitySchema).optional(),
  condition: Joi.string().optional()
}).options({ allowUnknown: false, convert: true });

exports.updatePropertyValidation = Joi.object({

  id: Joi.number().required(),
  propertyName: Joi.string().trim().min(1).optional(),
  description: Joi.string().trim().min(1).optional(),
  propertyTypeId: Joi.number().integer().positive().optional(),
  addressId: Joi.number().integer().positive().optional(),

  carpetArea: Joi.number().positive().precision(2).optional(),
  age: Joi.date().optional(),
  maintenancePrice: Joi.number().positive().optional(),
  price: Joi.number().positive().optional(),

  furnishedType: Joi.string().valid(...Object.values(furnished_type_enums)).optional(),
  listingType: Joi.string().valid(...Object.values(property_listing_type_enums)).optional(),

  availability: Joi.date().optional(),
  rentPerMonth: Joi.number().positive().optional(),
  deposit: Joi.number().positive().optional(),
  rentDurationInMonts: Joi.number().positive().optional(),
  numberOfRooms: Joi.number().positive().optional(),
  numberOfBathrooms: Joi.number().positive().optional(),

  amenitiesRemoved: Joi.array().items(Joi.number().integer().positive()).optional(),
  amenitiesAdded: Joi.array().items(amenitySchema).optional(),
  condition: Joi.string().optional()
}).options({ allowUnknown: false, convert: true });


exports.updatePropertyImageValidation = Joi.object({
  id: Joi.number().required(),
  removedIds: Joi.array().items(Joi.number().integer().positive()).optional(),
}).options({ allowUnknown: false });

exports.updatePropertyListringStatusValidation = Joi.object({
  id: Joi.number().required(),
  status : Joi.valid(...Object.values(property_status_enums)).required(),
}).options({ allowUnknown: false });

exports.approveRejectPropertyValidation = Joi.object({
  id: Joi.number().required(),
  approvalStatus : Joi.valid(...Object.values(approval_status_enums)).required(),
  rejectionReason: Joi.string().optional()
}).options({allowUnknown: false});

exports.reviewPropertyPurchaseRequestValidation = Joi.object({
  id: Joi.number().required(),
  status : Joi.valid(...Object.values(approval_status_enums)).required(),
}).options({ allowUnknown: false });

exports.fetchInterestedBuyers = Joi.object({
  id: Joi.number().required(),
  status : Joi.valid(...Object.values(property_purchase_request_status_enums)).optional(),
}).options({ allowUnknown: false });

exports.updateNegotiatedPriceValidation = Joi.object({
  id: Joi.number().required(),
  negotiatedPrice : Joi.number().positive().required()
}).options({ allowUnknown: false });