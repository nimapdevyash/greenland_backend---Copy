const moment = require('moment');
const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const { InternalServerError, BadRequestError, ValidationError } = require('../../utils/customError');
const db = require("../models");
const { Op } = require('sequelize');
const { generateBankProspect, generateBrokerageTemplate } = require('../../utils/generateBankProspect');
const {ErrorMessage , SuccessMesage} = require("../../utils/responseMessages");
const { approval_status_enums, property_listing_type_enums, property_status_enums, property_purchase_request_status_enums, account_status_enums, role_enums } = require('../../utils/enums');
const { generateBrokerageAgreement } = require('../../utils/agreements/generateBrokerageAgreement');
const message = "Property"

exports.addProperty = async (propertyData) => {
  return db.sequelize.transaction(async (transaction) => {
    const fieldsToRemove = {
      [property_listing_type_enums.sell]: [
        "rentPerMonth",
        "deposit",
        "duration",
      ],
      [property_listing_type_enums.rent]: ["finalPrice"],
    };
    if (typeof propertyData.age === "string")
      propertyData.age = moment.utc(propertyData.age, "YYYY-MM-DD").toDate();
    if (typeof propertyData.availability === "string")
      propertyData.availability = moment
        .utc(propertyData.availability, "YYYY-MM-DD")
        .toDate();
    const listing = propertyData.listingType;
    for (const f of fieldsToRemove[listing] || []) delete propertyData[f];
    if (
      listing === property_listing_type_enums.rent &&
      !propertyData.availability
    ) {
      throw new BadRequestError(
        "Availability Date is Required For Rent Type Listing"
      );
    }

    const amenitiesArray = (propertyData.amenities || []).map(
      (o) => o.amenityId
    );
    const [
      customerRecord,
      addressRecord,
      propertyTypeRecord,
      amenitiesRecords,
    ] = await Promise.all([
      commonFunctions.findOne(db.customer, {
        condition: { id: propertyData.ownerId },
        attributes: ["id", "firstName", "lastName", "email"],
        include: {
          model: db.address,
          as: "address",
          attributes: [
            "id",
            "stateName",
            "cityName",
            "mainAddress1",
            "mainAddress2",
          ],
        },
        raw: false,
      }),
      commonFunctions.findByPk(db.address, propertyData.addressId),
      commonFunctions.findByPk(db.propertyType, propertyData.propertyTypeId),
      amenitiesArray.length
        ? commonFunctions.findAll(db.amenities, {
            condition: { id: { [Op.in]: [...new Set(amenitiesArray)] } },
            attributes: ["id", "name"],
            raw: true,
          })
        : { count: 0, rows: [] },
    ]);

    commonFunctions.dataNotFound({
      data: addressRecord,
      message: "Invalid Address Id",
    });
    commonFunctions.dataNotFound({
      data: propertyTypeRecord,
      message: "Invalid Property Type Id",
    });
    const uniqueAmenityIds = [...new Set(amenitiesArray)];
    if (
      uniqueAmenityIds.length &&
      amenitiesRecords.count !== uniqueAmenityIds.length
    ) {
      throw new ValidationError("Amenity id is invalid");
    }

    if (listing === property_listing_type_enums.sell) {
      propertyData.amenityNames = amenitiesRecords.rows.map((a) => a.name);
      const bankProspect = generateBankProspect({
        ...propertyData,
        location: `${addressRecord.cityName}, ${addressRecord.stateName}`,
        type: propertyTypeRecord.name,
      });
      const uploaded = await commonFunctions.create(
        db.fileUpload,
        bankProspect,
        false,
        transaction
      );
      propertyData.bankProspectId = uploaded.id;
    }

    const brokerage = await generateBrokerageAgreement({
      ...propertyData,
      ...(customerRecord ? customerRecord.get({ plain: true }) : {}),
    });
    const uploadedBrokerage = await commonFunctions.create(
      db.fileUpload,
      brokerage,
      false,
      transaction
    );
    propertyData.brokerageTemplateId = uploadedBrokerage.id;

    const addedProperty = await commonFunctions.create(
      db.property,
      {
        ...propertyData,
        availability: propertyData.availability,
        carpetArea: Number(propertyData.carpetArea),
      },
      false,
      transaction
    );
    if (!addedProperty) throw new InternalServerError();

    const ops = [];

    if (uniqueAmenityIds.length) {
      const amenityRows = propertyData.amenities.map((obj) => ({
        propertyId: addedProperty.id,
        amenityId: obj.amenityId,
        value: obj.value,
      }));
      ops.push(
        commonFunctions.create(
          db.propertyAmenity,
          amenityRows,
          true,
          transaction
        )
      );
    }

    const propertyDocuments =
      propertyData.uploadedFiles?.propertyDocuments || [];
    if (propertyDocuments.length) {
      const docRows = propertyDocuments.map((documentId) => ({
        propertyId: addedProperty.id,
        documentId: Number(documentId),
      }));
      ops.push(
        commonFunctions.create(
          db.documentVerification,
          docRows,
          true,
          transaction
        )
      );
    }

    const propertyMedia = propertyData.uploadedFiles?.propertyMedia || [];
    if (propertyMedia.length) {
      const mediaRows = propertyMedia.map((mediaId) => ({
        propertyId: addedProperty.id,
        mediaId: Number(mediaId),
      }));
      ops.push(commonFunctions.create(db.media, mediaRows, true, transaction));
    }

    if (ops.length) await Promise.all(ops);

    return handleSuccess(SuccessMesage.CREATED(message));
  });
};

// amdin
exports.listPropertiesForAdmin = async ({
  page = 1,
  limit = 10,
  sortingType = 1,
  furnishedType,
  priceStart,
  search,
  propertyTypeId,
  propertyStatus ,
  listingType,
  priceEnd,
  cityId,
  stateId,
  approvalStatus,
  isListed ,
  isSuspended 
}) => {
  page = Number(page);
  limit = Number(limit);

  let filters = {
    [Op.and]: [
      search && { propertyName: { [Op.iLike]: `%${search}%` } },
      furnishedType && { furnishedType },
      propertyTypeId && { propertyTypeId },
      listingType && { listingType },
      approvalStatus && {approvalStatus},
      isListed && {isListed},
      isSuspended && {isSuspended},
      propertyStatus && {propertyStatus},
      (priceStart || priceEnd) && {
        price: {
          ...(priceStart && { [Op.gte]: priceStart }),
          ...(priceEnd && { [Op.lte]: priceEnd }),
        },
      },
    ].filter(Boolean),
  };

  let addressFilters = {
    [Op.and]: [cityId && { cityId }, stateId && { stateId }].filter(Boolean),
  };

  const propertyRecords = await commonFunctions.findAll(db.property, {
    distinct: true,
    condition: filters,
    include: [
      {
        model: db.customer,
        as: "owner",
        attributes: ["id", "firstName", "lastName", "mobile", "email"],
      },
      {
        model: db.propertyType,
        as: "propertyType",
        attributes: ["id", "name"],
      },
      {
        model: db.amenities,
        as: "propertyAmenities",
        attributes: ["id", "name"],
        through: {
          attributes: ["value"],
        },
      },
      {
        model: db.address,
        as: "address",
        attributes: {
          exclude: ["stateId", "cityId", "createdAt", "updatedAt", "deletedAt"],
        },
        ...((cityId || stateId) && { where: addressFilters, required: true }),
      },
      {
        model: db.fileUpload,
        as: "propertyMedia",
        attributes: ["url", "id", "mimeType", "extension"],
      },
      {
        model: db.fileUpload,
        as: "bankProspect",
        attributes: ["url", "id"],
      },
      {
        model: db.propertyPurchaseRequest,
        as: "propertyPurchaseRequests",
        where: { status: property_purchase_request_status_enums.interested },
        required: false,
      },
      {
        model: db.report,
        as: "reports",
        attributes: ["reporterId", "description"]
      }
    ],
    order: [["createdAt", Number(sortingType) === 1 ? "DESC" : "ASC"]],
    attributes: {
      exclude: ["deletedAt", "ownerId", "typeId", "addressId", "actionBy"],
    },
    ...commonFunctions.getPagination({ page, limit }),
  });
  commonFunctions.dataNotFound({
    data: propertyRecords.count,
    message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message,
  });

  propertyRecords.rows.forEach((property) => {
    property.dataValues.interestedBuyersCount =
      property.propertyPurchaseRequests?.length || 0;

    delete property.dataValues.propertyPurchaseRequests;
  });

  return handleSuccess(
    SuccessMesage.FETCHED("Properties"),
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: propertyRecords.count,
      responses: propertyRecords.rows,
    })
  );
};

// normal users
exports.listPropertiesForUsers = async ({
  page = 1,
  limit = 10,
  sortingType = 1,
  furnishedType,
  priceStart,
  search,
  propertyTypeId,
  listingType,
  priceEnd,
  cityId,
  stateId,
}) => {
  page = Number(page);
  limit = Number(limit);

  let filters = {
    [Op.and]: [
      // static
      { approvalStatus: approval_status_enums.approved },
      { isListed: true },
      { isSuspended: false },
      { propertyStatus: property_status_enums.available },

      // dynamic
      search && { propertyName: { [Op.iLike]: `%${search}%` } },
      furnishedType && { furnishedType },
      listingType && { listingType },
      propertyTypeId && { propertyTypeId },
      (priceStart || priceEnd) && {
        price: {
          ...(priceStart && { [Op.gte]: priceStart }),
          ...(priceEnd && { [Op.lte]: priceEnd }),
        },
      },
    ].filter(Boolean),
  };

  let addressFilters = {
    [Op.and]: [cityId && { cityId }, stateId && { stateId }].filter(Boolean),
  };

  const propertyRecords = await commonFunctions.findAll(db.property, {
    distinct: true,
    condition: filters,
    include: [
      {
        model: db.customer,
        as: "owner",
        attributes: ["id", "firstName", "lastName", "mobile", "email"],
      },
      {
        model: db.propertyType,
        as: "propertyType",
        attributes: ["id", "name"],
      },
      {
        model: db.amenities,
        as: "propertyAmenities",
        attributes: ["id", "name"],
        through: {
          attributes: ["value"],
        },
      },
      {
        model: db.address,
        as: "address",
        attributes: {
          exclude: ["createdAt", "updatedAt", "deletedAt"],
        },
        ...((cityId || stateId) && { where: addressFilters, required: true }),
      },
      {
        model: db.fileUpload,
        as: "propertyMedia",
        attributes: ["url", "id", "mimeType", "extension"],
      },
      {
        model: db.fileUpload,
        as: "bankProspect",
        attributes: ["url", "id"],
      },
      {
        model: db.propertyPurchaseRequest,
        as: "propertyPurchaseRequests",
        where: { status: property_purchase_request_status_enums.interested },
        required: false,
      },
      {
        model: db.report,
        as: "reports",
        attributes: ["reporterId", "description"],
      },
    ],
    order: [["createdAt", Number(sortingType) === 1 ? "DESC" : "ASC"]],
    attributes: {
      exclude: ["deletedAt", "ownerId", "typeId", "addressId", "actionBy"],
    },
    ...commonFunctions.getPagination({ page, limit }),
  });
  commonFunctions.dataNotFound({
    data: propertyRecords.count,
    message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message,
  });

  propertyRecords.rows.forEach((property) => {
    property.dataValues.interestedBuyersCount =
      property.propertyPurchaseRequests?.length || 0;

    delete property.dataValues.propertyPurchaseRequests;
  });

  return handleSuccess(
    SuccessMesage.FETCHED("Properties"),
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: propertyRecords.count,
      responses: propertyRecords.rows,
    })
  );
};

// amdmin
exports.retrivePropertyByIdForAdmin = async ({ id }) => {

  const propertyRecord = await commonFunctions.findOne(db.property, {
    condition: {id},
    include: [
      {
        model: db.customer,
        as: "owner",
        attributes: ["id", "firstName", "lastName", "mobile", "email"],
      },
      {
        model: db.propertyType,
        as: "propertyType",
        attributes: ["id", "name"],
      },
      {
        model: db.amenities,
        as: "propertyAmenities",
        attributes: ["id", "name"],
        through: { attributes: ["value"] },
        raw: true,
      },
      {
        model: db.address,
        as: "address",
        attributes: {
          exclude: ["stateId", "cityId", "createdAt", "updatedAt", "deletedAt"],
        },
      },
      {
        model: db.fileUpload,
        as: "propertyMedia",
        attributes: ["id", "url", "mimeType", "extension"],
      },
      {
        model: db.fileUpload,
        as: "bankProspect",
      },
      {
        model: db.propertyPurchaseRequest,
        as: "propertyPurchaseRequests",
        required: false,
      },
      {
        model: db.report,
        as: "reports",
        attributes: ["reporterId", "description"]
      }
    ],
    attributes: {
      exclude: [
        "updatedAt",
        "deletedAt",
        "ownerId",
        "typeId",
        "addressId",
        "actionBy",
      ],
    },
  });
  commonFunctions.dataNotFound({ data: propertyRecord, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(SuccessMesage.FETCHED(message), propertyRecord);
};

// users
exports.retrivePropertyByIdForUsers = async ({ id }) => {

  const propertyRecord = await commonFunctions.findOne(db.property, {
    condition: { id, isListed: true, isSuspended: false },
    include: [
      {
        model: db.customer,
        as: "owner",
        attributes: ["id", "firstName", "lastName", "mobile", "email"],
      },
      {
        model: db.propertyType,
        as: "propertyType",
        attributes: ["id", "name"],
      },
      {
        model: db.amenities,
        as: "propertyAmenities",
        attributes: ["id", "name"],
        through: { attributes: ["value"] },
        raw: true,
      },
      {
        model: db.address,
        as: "address",
        attributes: {
          exclude: ["stateId", "cityId", "createdAt", "updatedAt", "deletedAt"],
        },
      },
      {
        model: db.fileUpload,
        as: "propertyMedia",
        attributes: ["id", "url", "mimeType", "extension"],
      },
      // {
      //   model: db.fileUpload,
      //   as: "bankProspect",
      // },
      // {
      //   model: db.propertyPurchaseRequest,
      //   as: "propertyPurchaseRequests",
      //   where: {buyerId: userId},
      //   required: false,
      // },
      {
        model: db.report,
        as: "reports",
        attributes: ["reporterId", "description"]
      }
    ],
    attributes: {
      exclude: [
        "updatedAt",
        "deletedAt",
        "ownerId",
        "typeId",
        "addressId",
        "actionBy",
      ],
    },
  });
  commonFunctions.dataNotFound({ data: propertyRecord, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(SuccessMesage.FETCHED(message), propertyRecord);
};

exports.updatePropertyById = async ( id, { amenitiesRemoved = [], amenitiesAdded = [],propertyTypeId, ...updateBody }) => {

  if (propertyTypeId) {
    const propertyTypeRecord = await commonFunctions.findByPk( db.propertyType, propertyTypeId , {condition: {isSuspended: false}});
    if (!propertyTypeRecord) throw new BadRequestError("Invalid Property Type ID");
  }

  if (updateBody?.age && typeof updateBody.age === "string") updateBody.age = moment.utc(updateBody.age, "YYYY-MM-DD").toDate();
  if ( updateBody?.availability && typeof updateBody.availability === "string") updateBody.availability = moment.utc(updateBody.availability, "YYYY-MM-DD").toDate();

  if (amenitiesRemoved.length > 0) {
    const removedIds = await commonFunctions.destroy(db.propertyAmenity, {
      amenityId: { [Op.in]: amenitiesRemoved },
      propertyId: Number(id),
    });
    if (amenitiesRemoved.length !== removedIds) throw new BadRequestError("Invalid Remvoed Amenity Ids");
  }

  if (amenitiesAdded.length > 0) {
    amenitiesAdded.forEach((obj) => (obj["propertyId"] = Number(id)));
    const addedAmenities = await commonFunctions.create(
      db.propertyAmenity,
      amenitiesAdded,
      true
    );
    addedAmenities.some((amenities) => { if (!amenities) throw new InternalServerError( "Unable to assign this amenities to this property"); });
  }
  if (Object.keys(updateBody).length) {
    const propertyRecord = await commonFunctions.update( db.property, { id }, updateBody);
    commonFunctions.dataNotFound({ data: propertyRecord[0], message: "Invalid Property Id" });
  }
  return handleSuccess(SuccessMesage.UPDATED(message));
};

exports.deletePropertyById = async ({ id }) => {

  return db.sequelize.transaction(async transaction => {

    // delete assosiated amenities records
    await commonFunctions.destroy(db.propertyAmenity, { propertyId: Number(id) } , false , transaction);

    const propertyRecord = await commonFunctions.destroy(db.property, { id } , false , transaction);
    commonFunctions.dataNotFound({ data: propertyRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });

    return handleSuccess(SuccessMesage.DELETED(message));
  } )

};

exports.modifyPropertyImage = async ({ id, removedIds = [], uploadedFiles = [], }) => {

  return db.sequelize.transaction(async (transaction) => {
    const propertyRecord = await commonFunctions.findByPk(db.property, id);
    commonFunctions.dataNotFound({ data: propertyRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });

    if (removedIds.length > 0) {
      const removedFilesCount = await commonFunctions.destroy(
        db.media,
        {
          propertyId: propertyRecord.id,
          mediaId: { [Op.in]: removedIds },
        },
        false,
        transaction
      );

      if (removedIds.length !== removedFilesCount) {
        throw new BadRequestError("Invalid Assosiated Image Ids");
      }

      // also remove from file upload table
      await commonFunctions.destroy(
        db.fileUpload,
        {
          id: { [Op.in]: removedIds },
        },
        false,
        transaction
      );
    }

    if (uploadedFiles.length) {
      const propertyImages = uploadedFiles.map((fileId) => ({
        propertyId: id,
        mediaId: fileId,
      }));
      await commonFunctions.create(db.media, propertyImages, true, transaction);
    }
    return handleSuccess(SuccessMesage.UPDATED(message + " Images"));
  });
};

exports.modifyPropertyListingStatus = async ({ id, status }) => {

  const propertyRecord = await commonFunctions.findByPk(db.property , id);
  commonFunctions.dataNotFound({ data: propertyRecord, message: "Invalid Property Id" });

  if(propertyRecord.listingType == property_listing_type_enums.sell && status === property_status_enums.rented) throw new BadRequestError(`This Property Can't be ${status}`);
  if(propertyRecord.listingType == property_listing_type_enums.rent && status === property_status_enums.sold) throw new BadRequestError(`This Property Can't be ${status}`);
  if(propertyRecord.propertyStatus == status) throw new BadRequestError(`Property is already ${ status } `);

  const updatedPropertyRecord = await commonFunctions.update( db.property, { id : Number(id) }, {  propertyStatus : status });
  if(!updatedPropertyRecord[0]) throw new InternalServerError();
  await commonFunctions.update(db.propertyPurchaseRequest, { propertyId: id }, { status: property_purchase_request_status_enums.sold });
  return handleSuccess(SuccessMesage.UPDATED(message + " Status"));
};

exports.approveRejectProperty = async ({ id, approvalStatus, rejectionReason }) => {

  const propertyRecord = await commonFunctions.findByPk(db.property, id);
  commonFunctions.dataNotFound({ data: propertyRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });

  if (propertyRecord.approvalStatus !== approval_status_enums.pending) throw new BadRequestError( `property is already ${propertyRecord.approvalStatus}`);

  let updatedBody =
    approvalStatus === approval_status_enums.rejected
      ? { approvalStatus, rejectionReason, isListed: false }
      : { approvalStatus };

  const updatedPropertyRecord = await commonFunctions.update( db.property, { id }, updatedBody);
  commonFunctions.dataNotFound({ data: updatedPropertyRecord[0], message: ErrorMessage.GENERAL_ERROR.SERVER_ERROR.message });

  return handleSuccess(`Property ${approvalStatus}  Successfully`);
};

exports.fetchInterestedBuyers = async ({propertyId , sellerId , limit = 10 , page = 1 , status}) => {

  limit = Number(limit);
  page = Number(page);

  const condition = {
    [Op.and] : [
      sellerId && {sellerId},
      status && {status},
      propertyId && {propertyId}
    ].filter(Boolean)
  }

  const propertyInterestedBuyersRecords = await commonFunctions.findAll(
    db.propertyPurchaseRequest,
    {
      condition,
      include: [
        {
          model: db.customer,
          as: "buyer",
          attributes: ["id", "firstName", "lastName", "mobile" , "email"],
          where: {
            status : account_status_enums.active
          },
          required : true
        },
        {
          model: db.property,
          as: "property",
          // attributes: ["id", "propertyName"],
        }
      ]
    }
  );
  commonFunctions.dataNotFound({data: propertyInterestedBuyersRecords.count , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

  return handleSuccess(
    SuccessMesage.FETCHED(
      "Interested Buyers"
    ),
    commonFunctions.paginatedResponse({
        page,
        limit,
        totalCount: propertyInterestedBuyersRecords.count,
        responses: propertyInterestedBuyersRecords.rows,
      })
  );
}

// seller
exports.reviewPropertyPurchaseRequest = async ({ id, userId, status }) => {
  const propertyPurchaseRequestRecord = await commonFunctions.update( db.propertyPurchaseRequest, { id, sellerId: userId }, { status });
  commonFunctions.dataNotFound({ data: propertyPurchaseRequestRecord[0], message: "Invalid Id for Property Purchase request" });

  return handleSuccess(SuccessMesage.UPDATED("Property Purchase Request"));
};

exports.retriveMyProperty = async ({ page = 1, limit = 10, furnishedType, priceStart, propertyTypeId, listingType, priceEnd, cityId, stateId, ownerId }) => {

  page = Number(page);
  limit = Number(limit);

  let filters = {
    [Op.and]: [
      { isListed: true },
      furnishedType && { furnishedType },
      propertyTypeId && { propertyTypeId },
      listingType && { listingType },
      (priceStart || priceEnd) && {
        price: {
          ...(priceStart && { [Op.gte]: priceStart }),
          ...(priceEnd && { [Op.lte]: priceEnd }),
        },
      },
    ].filter(Boolean),
    ownerId,
  };

  let addressFilters = {
    [Op.and]: [cityId && { cityId }, stateId && { stateId }].filter(Boolean),
  };

  const propertyRecords = await commonFunctions.findAll(db.property, {
    distinct: true,
    condition: filters,
    include: [
      {
        model: db.customer,
        as: "owner",
        attributes: ["id", "firstName", "lastName", "mobile", "email"],
      },
      {
        model: db.propertyType,
        as: "propertyType",
        attributes: ["id", "name"],
      },
      {
        model: db.amenities,
        as: "propertyAmenities",
        attributes: ["id", "name"],
      },
      {
        model: db.address,
        as: "address",
        attributes: {
          exclude: ["stateId", "cityId", "createdAt", "updatedAt", "deletedAt"],
        },
        ...(cityId || stateId ? { where: addressFilters } : {}),
      },
      {
        model: db.fileUpload,
        as: "propertyMedia",
        attributes: ["id", "url", "mimeType", "extension"],
      },
      {
        model: db.fileUpload,
        as: "bankProspect",
      },
      {
        model: db.propertyPurchaseRequest,
        as: "propertyPurchaseRequests",
        attributes: ["id"],
        where: { status: property_purchase_request_status_enums.interested },
        required: false,
      },
    ],
    order: [["createdAt","DESC"]],
    attributes: { exclude: [ "updatedAt", "deletedAt", "ownerId", "typeId", "addressId", "actionBy" ] },
    ...commonFunctions.getPagination({ page, limit }),
  });
  commonFunctions.dataNotFound({ data: propertyRecords.count, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(
SuccessMesage.FETCHED("Properties"),
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: propertyRecords.count,
      responses: propertyRecords.rows,
    })
  );
};

exports.suspendProperty = async ({id , suspensionReason}) => {

  const propertyRecord = await commonFunctions.update(db.property , {id} , {isSuspended: true, isListed: false , suspensionReason}) ;
  if(!propertyRecord[0]) throw new BadRequestError("Invalid Property Id");

  return handleSuccess("Property Suspended Successfully");
}

// NOTE: as of now only seller can update the negotiated price
exports.updateNegotiatedPrice = async ({id , negotiatedPrice , userId}) => {
  const propertyPurchaseRequestRecord = await commonFunctions.update( db.propertyPurchaseRequest, { id , sellerId: userId }, { negotiatedPrice });
  commonFunctions.dataNotFound({ data: propertyPurchaseRequestRecord[0], message: "Invalid Id for Property Purchase request" });

  return handleSuccess(SuccessMesage.UPDATED("Negotiated Price"));
};

exports.haveAUserShownInterest = async ({propertyId , userId}) => {
  const propertyPurchaseRequestRecord = await commonFunctions.findOne(db.propertyPurchaseRequest , {
    condition: {
        propertyId,
        buyerId : userId
    },
    raw: true
  });
  
  commonFunctions.dataNotFound({data: propertyPurchaseRequestRecord , message: "No Interest Found"});

  return handleSuccess(SuccessMesage.FETCHED("Property Interst"));
}