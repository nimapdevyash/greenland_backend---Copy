
/* eslint-disable max-len */
const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const {ErrorMessage, SuccessMesage } = require("../../utils/responseMessages");
const db = require("../models");
const { InternalServerError, BadRequestError, NoDataFoundError, ForbiddenError } = require("../../utils/customError");
const { Op } = require("sequelize");
const { approval_status_enums, service_interest_status } = require("../../utils/enums");
const message = "Service Provider";

exports.createProviderRegistration = async (body, uploadedFiles) => {
  return db.sequelize.transaction(async (transaction) => {
    const [userRecord, serviceRecord, serviceSpecializedRecord] =
      await Promise.all([
        commonFunctions.findByPk(db.customer, body.providerId),
        commonFunctions.findByPk(db.service, body.serviceId),
        body.serviceSpecializationId
          ? commonFunctions.findByPk(
              db.serviceSpecialization,
              body.serviceSpecializationId
            )
          : Promise.resolve(null),
      ]);

    commonFunctions.dataNotFound({ data: userRecord, message: ErrorMessage.USER_ERROR.INVALID_CREDENTIALS.message });
    commonFunctions.dataNotFound({ data: serviceRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });
    if (body.serviceSpecializationId) {
      commonFunctions.dataNotFound({ data: serviceSpecializedRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });
    }

    const serviceProviderRecord = await commonFunctions.create( db.serviceProvider, body, false, transaction);
    if(!serviceProviderRecord) throw new InternalServerError("Unable to create Service Provider");

    const ops = [];
    if (uploadedFiles.media?.length) {
      const mediaRows = uploadedFiles.media.map((id) => ({
        mediaId: id,
        serviceProviderId: serviceProviderRecord.id,
      }));
      ops.push(commonFunctions.create(db.media, mediaRows, true, transaction));
    }
    if (uploadedFiles.documentVerification?.length) {
      const docRows = uploadedFiles.documentVerification.map((id) => ({
        serviceProviderId: serviceProviderRecord.id,
        documentId: id,
      }));
      ops.push( commonFunctions.create(db.documentVerification, docRows, true, transaction));
    }
    if (ops.length) await Promise.all(ops);

    return handleSuccess(SuccessMesage.CREATED(message), serviceProviderRecord);
  });
};

exports.updateProvider = async (body, id) => {

  if(body?.serviceId) {
    const serviceRecord = await commonFunctions.findByPk(db.service,body.serviceId );
    commonFunctions.dataNotFound({ data: serviceRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });
  }

  const serviceProviderRecord = await commonFunctions.update( db.serviceProvider, { id }, body);
  commonFunctions.dataNotFound({data: serviceProviderRecord[0] , message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message});

  return handleSuccess(SuccessMesage.UPDATED(message));
};

exports.listProviders = async ({page = 1 , limit = 10 , approvalStatus , search , serviceId , order = 1}) => {

  if(approvalStatus && !Object.values(approval_status_enums).includes(approvalStatus)) 
    throw new BadRequestError("Invalid approvalStatus Value");

  const condition = {
    [Op.and]: [
      { isSuspended: false },
      approvalStatus && { approvalStatus },
      search && { businessName: { [Op.iLike]: `%${search}%` } },
      serviceId && { serviceId },
    ].filter(Boolean),
  };

  const serviceProviderRecords = await commonFunctions.findAll(db.serviceProvider , {
    condition,
    include : [
      {
        model : db.service,
        as: "providedServices"
      },
      {
        model: db.serviceSpecialization,
        as: "serviceSpecialization",
      },
      {
        model: db.user,
        as: "reviewedBy",
        attributes : ["id" , "firstName" , "lastName" , "email" , "mobile"]
      },
      {
        model: db.customer,
        as: "provider",
        attributes : ["id" , "firstName" , "lastName" , "email" , "mobile"]
      },
      {
        model: db.media,
        as: "serviceProviderMedias",
        attributes: ["id","mediaId"],
        include: [
          {
            model : db.fileUpload,
            as: "serviceProviderImages",
            attributes: ["id","url"],
          }
        ]
      },
      {
        model: db.address,
        as: "address",
        attributes: ["cityName","stateName"]
      },
      {
        model: db.report,
        as: "reports",
        attributes: ["reporterId", "description"],
      }
    ],
    ...commonFunctions.getPagination({page , limit}),
    order: [["createdAt" , Number(order) !== 1 ? "ASC" : "DESC" ]]
  })
  commonFunctions.dataNotFound({data: serviceProviderRecords.count , message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message});

  return handleSuccess(
    SuccessMesage.FETCHED(message),
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: serviceProviderRecords.count,
      responses: serviceProviderRecords.rows,
    })
  );
};

exports.getProviderById = async ({id}) => {

  const serviceProviderRecord = await commonFunctions.findByPk(
    db.serviceProvider,
    id,
    {
      condition: {
        isSuspended: false,
      },
      include: [
        {
          model: db.service,
          as: "providedServices",
        },
        {
          model: db.serviceSpecialization,
          as: "serviceSpecialization",
        },
        {
          model: db.user,
          as: "reviewedBy",
          attributes: ["id", "firstName", "lastName", "email", "mobile"],
        },
        {
          model: db.customer,
          as: "provider",
          attributes: ["id", "firstName", "lastName", "email", "mobile"],
        },
        {
          model: db.media,
          as: "serviceProviderMedias",
          attributes: ["id", "mediaId"],
          include: [
            {
              model: db.fileUpload,
              as: "serviceProviderImages",
              attributes: ["id", "url"],
            },
          ],
        },
        {
          model: db.address,
          as: "address",
          attributes: ["stateName", "cityName"],
        },
        {
          model: db.report,
          as: "reports",
          attributes: ["reporterId", "description"],
        },
      ],
      raw: false,
    }
  );
  commonFunctions.dataNotFound({ data: serviceProviderRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });

  return handleSuccess(SuccessMesage.FETCHED(message), serviceProviderRecord);
};

exports.fetchMyServices = async ({userId , page = 1 , limit = 10 , approvalStatus }) => {

  if (approvalStatus && !Object.values(approval_status_enums).includes(approvalStatus))
    throw new BadRequestError("Invalid approvalStatus Value");

  if(!approvalStatus){
    approvalStatus = approval_status_enums.approved;
  }

  const servicesRecords = await commonFunctions.findAll(db.serviceProvider, {
    condition: {
      providerId: userId,
      ...(approvalStatus !== undefined && { approvalStatus }),
    },
    include: [
      {
        model: db.service,
        as: "providedServices",
      },
      {
        model: db.serviceSpecialization,
        as: "serviceSpecialization",
      },
      {
        model: db.user,
        as: "reviewedBy",
        attributes: ["id", "firstName", "lastName", "email", "mobile"],
      },
      {
        model: db.customer,
        as: "provider",
        attributes: ["id", "firstName", "lastName", "email", "mobile"],
      },
      {
        model: db.address,
        as: "address",
        attributes: ["cityName"]
      },
      {
        model: db.serviceInterest,
        as: "serviceInterest",
        attributes: ["approvalStatus"],
        where : { approvalStatus: service_interest_status.pending },
        required: false,
      },
      {
        model: db.media,
        as: "serviceProviderMedias",
        attributes: ["id", "mediaId"],
        include: [
          {
            model: db.fileUpload,
            as: "serviceProviderImages",
            attributes: ["id", "url"],
          },
        ],
      },
    ],
    ...commonFunctions.getPagination({ page, limit }),
  });
  commonFunctions.dataNotFound({ data: servicesRecords.count, message: ErrorMessage.GENERAL_ERROR.DATA_NOT_FOUND.message });

  return handleSuccess(
    SuccessMesage.FETCHED(message),
    commonFunctions.paginatedResponse({
      limit,
      page,
      totalCount: servicesRecords.count,
      responses: servicesRecords.rows,
    })
  );
};

exports.removeProviderById = async ({id}) => {

  const serviceProviderRecord = await commonFunctions.destroy(db.serviceProvider, {id} );
  commonFunctions.dataNotFound({ data: serviceProviderRecord, message: ErrorMessage.GENERAL_ERROR.INVALID_INPUT.message });

  return handleSuccess(SuccessMesage.DELETED(message));
};

exports.modifyServiceProviderMedias = async ({ serviceProviderId, removedMedia = [], removedDocument = [], uploadedFiles }) => {
  return db.sequelize.transaction(async (transaction) => {
    const transactionData = [];

    if (removedMedia.length)
      await commonFunctions.destroy( db.media, { mediaId: { [Op.in]: removedMedia } }, false, transaction);

    if (removedDocument.length)
      await commonFunctions.destroy( db.documentVerification, { documentId: { [Op.in]: removedDocument } }, false, transaction);

    if ( uploadedFiles && uploadedFiles["media"] && uploadedFiles["media"].length > 0) {
      const serviceProviderMedia = uploadedFiles["media"].map((id) => ({ serviceProviderId, mediaId: id }));
      transactionData.push( commonFunctions.create( db.media, serviceProviderMedia, true, transaction));
    }
    if ( uploadedFiles && uploadedFiles["documentVerification"] && uploadedFiles["documentVerification"].length > 0) {
      const serviceProviderDocument = uploadedFiles["documentVerification"].map( (id) => ({ serviceProviderId, documentId: id }));
      transactionData.push( commonFunctions.create( db.documentVerification, serviceProviderDocument, true, transaction));
    }
    if (transactionData.length) await Promise.all(transactionData);
    return handleSuccess("Modification Service Provider Media Successfully");
  });
};

exports.fetchServiceInterest = async (query) => {
    const { page, limit, offset } = commonFunctions.getPagination({
    page: Number(query.page) || 1,
    limit: Number(query.limit) || 10,
  });

  let approvalStatus = query.approvalStatus || approval_status_enums.pending ;

  const result = await commonFunctions.findAll(db.serviceInterest, { condition: { approvalStatus }, limit, offset});
  if(result.count === 0){
    throw new NoDataFoundError("No Service Interest Found");
  };
  return handleSuccess("Fetch Service Interest successfully", commonFunctions.paginatedResponse({ page, limit, totalCount: result.count, responses: result.rows }));
};

exports.modifyServiceInterest = async(id, body) => {
  const checkIfServiceInterestExist = await commonFunctions.findByPk(db.serviceInterest, id);
  commonFunctions.dataNotFound({ data:checkIfServiceInterestExist, message:"No Service Interest Found"});
  const result = await commonFunctions.update(db.serviceInterest, { id }, body);
  if(result[0] === 0){
    throw new InternalServerError();
  };
  return handleSuccess("Modified Service Interest successfully");
};

exports.fetchServiceInterestById = async(id) => {
  const result = await commonFunctions.findByPk(db.serviceInterest, id, {
    condition: { approvalStatus: approval_status_enums.approved },
    include: [
      {
        model: db.customer,
        as: "buyer",
        attributes: ["firstName","lastName","email","mobile"],
      },
    ],
    raw: false,
    attributes: ["id","unlockedAt"],
  });
  commonFunctions.dataNotFound({ data: result, message: "Service Not Approved Yet"});
  if(!result.unlockedAt){
    throw new ForbiddenError("You cannot access buyer Details, unless you pay your 15% of your service amount");
  };
  return handleSuccess("User Details Fetched Successfully", result);
};

exports.markCompleteServiceInterest = async(id) => {
  const result = await commonFunctions.update(db.serviceInterest, { id }, { completedAt: new Date()});
  if(result[0] === 0){
    throw new InternalServerError();
  };
  return handleSuccess("Mark service interest as completed");
};

exports.fetchServiceInterestByServiceId = async(serviceProviderId, query) => {
  const { page, limit, offset } = commonFunctions.getPagination({ page: query.page, limit: query.limit });
  const result = await commonFunctions.findAll(db.serviceInterest, {
    condition: {
      serviceProviderId,
    },
    include: [
      {
        model: db.customer,
        as: "buyer",
        attributes: ["id"],
        include: [
          {
            model: db.address,
            as: "address",
            attributes: ["cityName"]
          }
        ]
      }
    ],
    limit,
    offset,
    attributes:["id", "approvalStatus"]
  });
  if(result.count === 0){
    throw new NoDataFoundError("No Service Interest Found for this service Id", serviceProviderId);
  };

  return handleSuccess("fetched service interest fetched successfully", commonFunctions.paginatedResponse({ page, limit, totalCount: result.count, responses:result.rows }));
};
exports.modifyServiceProviderApprovalStatus = async(id, body) => {
  const result = await commonFunctions.update(db.serviceProvider, { id }, body);
  if(result[0] === 0){
    throw new InternalServerError();
  };
  return handleSuccess("Service Provider approvalStatus modified successfully");
}


exports.suspendServiceProvider = async ({id , suspensionReason}) => {

  const serviceProviderRecord = await commonFunctions.update(db.serviceProvider , {id} , {isSuspended: true , suspensionReason}) ;
  if(!serviceProviderRecord[0]) throw new BadRequestError("Invalid Service Provider Id");

  return handleSuccess("Service Provider Suspended Successfully");

}