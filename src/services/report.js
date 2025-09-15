const { findOne, findByPk, create, update, destroy, findAll, getPagination, dataNotFound, paginatedResponse } = require("../../utils/commonFunctions");
const { BadRequestError, InternalServerError } = require("../../utils/customError");
const { SuccessMesage } = require("../../utils/responseMessages");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

const message = "Report";

exports.addReport = async ({propertyId , serviceProviderId , reporterId , description}) => {

    if(serviceProviderId && propertyId) throw new BadRequestError("Only one out of property or serviceProvider can be reported at once");
    if(!serviceProviderId && !propertyId) throw new BadRequestError("PropertyId or serviceProviderId is required");

    if(propertyId) {
        const propertyRecord = await findByPk(db.property , propertyId);
        if(!propertyRecord) throw new BadRequestError("Invalid Property Id");
    }

    if(serviceProviderId) {
        const serviceProviderRecord = await findByPk( db.serviceProvider, serviceProviderId);
        if(!serviceProviderRecord) throw new BadRequestError("Invalid serviceProvider Id");
    }

    const reportRecord = await create(db.report , {propertyId , serviceProviderId , reporterId , description});
    if(!reportRecord) throw new InternalServerError();

    return handleSuccess(SuccessMesage.CREATED(message));
};

exports.listReports = async ({reporterId , serviceProviderId , propertyId , page = 1 , limit = 10}) => {

    const reportRecords = await findAll(db.report , {
        condition: {
            ...(reporterId && {reporterId}),
            ...(serviceProviderId && {serviceProviderId}),
            ...(propertyId && {propertyId}),
        },
        include: [
            {
                model: db.property,
                as: "reportedProperty",
                attributes: ["propertyName" , "id" , "price" , "addressId", "age"],
                include: [
                    {
                        model: db.address,
                        as: "address"
                    }
                ]
            },
            {
                model: db.customer,
                as: "reportedBy",
                attributes: ["id" , "firstName" , "lastName" , "email", "mobile" ]
            },
            {
                model: db.serviceProvider,
                as: "reportedServiceProvider",
                attributes: ["id", "providerId" , "serviceId" , "businessName"],
                include: [
                    {
                        model: db.customer,
                        as: "provider",
                        attributes: ["id" , "firstName", "lastName" , "email" , "mobile"]
                    },
                    {
                        model: db.service,
                        as: "providedServices",
                    }
                ]
            }
        ],
        ...getPagination({limit , page})
    });
    dataNotFound({data: reportRecords.count , message: "No Report Records Found"});

    return handleSuccess(
      SuccessMesage.FETCHED(message),
      paginatedResponse({
        page,
        limit,
        totalCount: reportRecords.count,
        responses: reportRecords.rows,
      })
    );
}

exports.getReportById = async ({id}) => {

    const reportRecord = await findByPk(db.report , id, {
        include: [
            {
                model: db.property,
                as: "reportedProperty",
                attributes: ["propertyName" , "id" , "price" , "addressId", "age"],
                include: [
                    {
                        model: db.address,
                        as: "address"
                    }
                ]
            },
            {
                model: db.customer,
                as: "reportedBy",
                attributes: ["id" , "firstName" , "lastName" , "email", "mobile" ]
            },
            {
                model: db.serviceProvider,
                as: "reportedServiceProvider",
                attributes: ["id", "providerId" , "serviceId" , "businessName"],
                include: [
                    {
                        model: db.customer,
                        as: "provider",
                        attributes: ["id" , "firstName", "lastName" , "email" , "mobile"]
                    },
                    {
                        model: db.service,
                        as: "providedServices",
                    }
                ]
            }
        ],
        raw: false
    });
    dataNotFound({data: reportRecord , message: "No Report Records Found"});

    return handleSuccess( SuccessMesage.FETCHED(message), reportRecord);
}

exports.updateReport = async ({reportId , description}) => {

    const reportRecord = await update(db.report , {id: reportId} , {description});
    if(!reportRecord[0]) throw new InternalServerError();

    return handleSuccess(SuccessMesage.UPDATED(message));
};

exports.deleteReport = async ({ id }) => {
  const removedReportRecordsCount = await destroy(db.report, { id });
  if (!removedReportRecordsCount) throw new BadRequestError("Invalid Report Id");

  return handleSuccess(SuccessMesage.DELETED(message));
};
