const commonFunctions = require("../../utils/commonFunctions");
const { NoDataFoundError, BadRequestError } = require("../../utils/customError");
const { generateInvoiceReceipt } = require("../../utils/generateInvoiceReceipt");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

exports.fetchMyOrders = async(query, buyerId) => {
    const { page, limit ,offset } = commonFunctions.getPagination({ page: query.page, limit: query.limit });
    const result = await commonFunctions.findAll(db.order, {
        condition: { buyerId },
        limit,
        offset,
    });
    if(result.count === 0){
        throw new NoDataFoundError("No Order found");
    };
    return handleSuccess("Orders fetched successfully", commonFunctions.paginatedResponse({ page, limit, totalCount: result.count, responses: result.rows }))
};

exports.fetchOrders = async(query) => {
    const { page, limit ,offset } = commonFunctions.getPagination({ page: query.page, limit: query.limit });
    const result = await commonFunctions.findAll(db.order, {
        limit,
        offset,
    });
    if(result.count === 0){
        throw new NoDataFoundError("No Order found");
    };
    return handleSuccess("Orders fetched successfully", commonFunctions.paginatedResponse({ page, limit, totalCount: result.count, responses: result.rows }))
};

exports.fetchOrderById = async(id, query) => {
    const result = await commonFunctions.findOne(db.order, {
        condition: {
           id,
        },
        include: [
            {
                model: db.payment,
                as: "orderDetail",
                attributes: ["invoiceNo","transactionId","status","createdAt"]
            },
            {
                model: db.customer,
                as: "buyer",
                attributes: ["firstName","lastName","mobile","email"]
            },
            {
                model: db.subscriptionPlan,
                as: "subscriptionPlan",
                attributes: ["name","type"],
            },
            {
                model: db.serviceInterest,
                as: "serviceInterest",
                attributes: ["serviceProviderId","status"],
                include: [
                    {
                        model: db.serviceProvider,
                        as: "serviceProvider",
                        attributes: ["description","businessName","status","price"]
                    }
                ]
            }
        ]
    });

    if(!result){
        throw new BadRequestError("No Order found based on this id ",id);
    }

    if(query.report){
        const link = await generateInvoiceReceipt(result);
        return handleSuccess("invoice generated successfully", link);
    };

    return handleSuccess("fetch order successfully", result);

};