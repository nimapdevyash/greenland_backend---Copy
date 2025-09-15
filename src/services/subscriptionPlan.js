const commonFunctions = require("../../utils/commonFunctions");
const { InternalServerError, NoDataFoundError, BadRequestError } = require("../../utils/customError");
const { subscription_plan_history_action_types_enums } = require("../../utils/enums");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

exports.createSubscriptionPlan = async (body) => {
  return db.sequelize.transaction(async (transaction) => {
    const result = await commonFunctions.create( db.subscriptionPlan, body, false, transaction);
    if (!result) throw new InternalServerError();

    const historyRecord = await commonFunctions.create(
      db.subscriptionPlanHistory,
      {
        ...body,
        planId: result.id,
        actionType: subscription_plan_history_action_types_enums.create,
      },
      false,
      transaction
    );
    if (!historyRecord) throw new InternalServerError();

    return handleSuccess("Subscription Plan Created Successfully", result);
  });
};

exports.fetchSubscriptionPlan = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.subscriptionPlan, {
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Subscription Plan Found");
  };
  return handleSuccess('Subscription Plan Fetched Successfully', commonFunctions.paginatedResponse({ page, limit, totalCount: result.count, responses: result.rows }));
};

exports.fetchSubscriptionPlanById = async (id) => {
    const result = await commonFunctions.findByPk(db.subscriptionPlan, id);
    if(!result){
        throw new BadRequestError(`Could not find any data associated to this ${id}`);
    }
    return handleSuccess('Subscription Plan Fetched Successfully', result);
};

exports.modifySubscriptionPlanById = async (id, body) => {
  return db.sequelize.transaction(async transaction => {

    const result = await commonFunctions.update(db.subscriptionPlan, { id }, body, { returning: true }, transaction);
    if(result[0] === 0) throw new InternalServerError();

    const historyRecord = await commonFunctions.create(
      db.subscriptionPlanHistory,
      {
        ...body,
        planId: id,
        actionType: subscription_plan_history_action_types_enums.update,
      },
      false,
      transaction
    );
    if(!historyRecord) throw new InternalServerError();

    return handleSuccess('Subscription Plan Modified Successfully', result);
  });
};

exports.removeSubscriptionPlanById = async (id) => {
  return db.sequelize.transaction(async transaction => {

    const subscriptionPlanRecord = await commonFunctions.findByPk(db.subscriptionPlan , id);

    const result = await commonFunctions.destroy(db.subscriptionPlan, { id } , false , transaction);
    if (!result) throw new InternalServerError();

    const historyRecord = await commonFunctions.create(
      db.subscriptionPlanHistory,
      {
        ...subscriptionPlanRecord,
        planId: id,
        actionType: subscription_plan_history_action_types_enums.delete,
      },
      false,
      transaction
    );
    if (!historyRecord) throw new InternalServerError();

    return handleSuccess("Subscription Plan Removed Successfully");
  });
};

exports.getHistoryOfSubscriptionPlan = async ({id , limit = 10 , page = 1}) =>  {
  const subscriptionPlanHistoryRecords = await commonFunctions.findAll(
    db.subscriptionPlanHistory,
    {
      condition: { planId: id },
      ...commonFunctions.getPagination({ limit, page }),
    }
  );
  commonFunctions.dataNotFound({data: subscriptionPlanHistoryRecords.count , message: "No History Found"});

  return handleSuccess(
    "History of Subscription Plan Fetch Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: subscriptionPlanHistoryRecords.count,
      responses: subscriptionPlanHistoryRecords.rows,
    })
  );
}