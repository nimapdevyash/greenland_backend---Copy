const commonFunctions = require("../../utils/commonFunctions");
const {
  NoDataFoundError,
  BadRequestError,
  InternalServerError,
} = require("../../utils/customError");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");
const moment = require("moment");

exports.fetchAllSubscription = async (query) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.subscription, {
    include: [
      {
        model: db.customer,
        as: "subscriber",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.subscriptionPlan,
        as: "subscriptionPlan",
      },
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Subscription Found");
  }
  return handleSuccess(
    "Fetched Subscription Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchSubscriptionById = async (id) => {
  const result = await commonFunctions.findByPk(db.subscription,id, {
    include: [
      {
        model: db.customer,
        as: "subscriber",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.subscriptionPlan,
        as: "subscriptionPlan",
      },
    ],
    raw: false,
  });
  if (!result) {
    throw BadRequestError("No Subscription Found with this id");
  }
  return handleSuccess("Fetch Subscription Successfully", result);
};

exports.modifySubscriptionById = async (id, body) => {
  const result = await commonFunctions.update(db.subscription, { id }, body, {
    returning: true,
  });
  if (result[0] === 0) {
    throw new InternalServerError();
  }
  return handleSuccess("Successfully modified the subscription");
};

exports.removeSubscriptionById = async (id) => {
  const result = await commonFunctions.destroy(db.subscription, { id });
  if (!result) {
    throw new InternalServerError();
  }
  return handleSuccess("Successfully removed the subscription");
};

exports.createSubscription = async (body, userId) => {
  const checkifSubscriptionPlanExist = await commonFunctions.findByPk(
    db.subscriptionPlan,
    body.subscriptionPlanId
  );
  if (!checkifSubscriptionPlanExist) {
    throw new BadRequestError("No Data Found");
  };
  const checkIfSubscriptionExist = await commonFunctions.findOne(db.subscription, { subscriptionPlanId:body.subscriptionPlanId,subscriberId:userId });
  body.subscriberId = userId;
  if(checkIfSubscriptionExist){
    body.startDate = moment(checkIfSubscriptionExist.endDate).add(1,"day").toDate();
    body.endDate = moment(body.startDate).add(checkifSubscriptionPlanExist.duration, "months");
  }else{
    body.startDate = moment().toDate();
    body.endDate = moment()
    .add(checkifSubscriptionPlanExist.duration, "months")
    .toDate();
  }
 
  body.taxAmount = (checkifSubscriptionPlanExist.amount * checkifSubscriptionPlanExist.commissionRate) / 100;//Added 0 for a reason as we don't have tax values.
  body.amount = checkifSubscriptionPlanExist.amount;
  body.totalAmount = body.taxAmount + body.amount;
  const result = await commonFunctions.create(db.subscription, body);
  if (!result) {
    throw new InternalServerError();
  }
  return handleSuccess("Subscription Created Successfully", result);
};

exports.fetchMySubscription = async (query, subscriberId) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.subscription, {
    include: [
      {
        model: db.customer,
        as: "subscriber",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.subscriptionPlan,
        as: "subscriptionPlan",
      },
    ],
    limit,
    offset,
    condition: { subscriberId },
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Subscription Found");
  }

  return handleSuccess(
    "Subscription Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};
