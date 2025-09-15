const commonFunctions = require("../../utils/commonFunctions");
const { InternalServerError, BadRequestError } = require("../../utils/customError");
const { approval_status_enums } = require("../../utils/enums");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

exports.createTempOrder = async (body, buyerId) => {
    body.buyerId = buyerId;
    const taxAmount = 100; /// Will Update when get to know about tax 
    if(body.type === "service"){
        if(!body.serviceInterestId){
            throw new BadRequestError("Service Interest Id is required for Service order");
        };
        const serviceInterestRecord = await commonFunctions.findByPk(db.serviceInterest, body.serviceInterestId);
        if(!serviceInterestRecord || serviceInterestRecord.approvalStatus !== approval_status_enums.approved){
            throw new BadRequestError("No Service Interest exist");
        };
        if(serviceInterestRecord.orderId){
            throw new BadRequestError("Order Already Processed");
        };
        const serviceProvider = await commonFunctions.findByPk(db.serviceProvider, serviceInterestRecord.serviceProviderId);
        body.amount = Number((serviceProvider.price / 100 ) * 15); /// Hard Coded this 15 for purpose will add this from app setting. 
        body.taxAmount = taxAmount;
        body.totalAmount = body.amount + body.taxAmount;
    }else{
         if(!body.subscriptionPlanId){
            throw new BadRequestError("Subscription Plan Id is required for Subscription order");
        };
        const checkIfSubscriptionPlanExist = await commonFunctions.findByPk(db.subscriptionPlan, body.subscriptionPlanId);
        if(!checkIfSubscriptionPlanExist){
            throw new BadRequestError("No Subscription plan exist");
        };
        body.amount = +checkIfSubscriptionPlanExist.amount 
        body.taxAmount = taxAmount;
        body.totalAmount = body.amount + body.taxAmount;
    };
    const result = await commonFunctions.create(db.tempOrder, body);
    if(!result){
        throw new InternalServerError();
    };
    return handleSuccess("Temp Order Created Successfully", result);
};