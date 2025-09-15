const { Op } = require("sequelize");
const commonFunctions = require("../../utils/commonFunctions");
const { NoDataFoundError } = require("../../utils/customError");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

exports.fetchSellerSubscribers = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const condition = {};
  if (query.status) {
    condition["status"] = query.status;
  }
  if (query.search) {
    condition[Op.or] = [
      { firstName: { [Op.iLike]: `%${query.search}%` } },
      { lastName: { [Op.iLike]: `%${query.search}%` } },
      { email: { [Op.iLike]: `%${query.search}%` } },
    ];
  }
  const result = await commonFunctions.findAll(db.subscription, {
    include: [
      {
        model: db.subscriptionPlan,
        as: "subscriptionPlan",
        where: {
          type: "seller",
        },
        required: true,
      },
      {
        model: db.customer,
        as: "subscriber",
        where: {
          ...condition,
        },
        required: true,
      },
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Seller Subscription Found");
  }
  return handleSuccess(
    "Seller Subscriptions Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchServiceProviderSubscribers = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const condition = {};
  if (query.status) {
    condition["status"] = query.status;
  }
  if (query.search) {
    condition[Op.or] = [
      { firstName: { [Op.iLike]: `%${query.search}%` } },
      { lastName: { [Op.iLike]: `%${query.search}%` } },
      { email: { [Op.iLike]: `%${query.search}%` } },
    ];
  }
  const result = await commonFunctions.findAll(db.subscription, {
    include: [
      {
        model: db.subscriptionPlan,
        as: "subscriptionPlan",
        where: {
          type: "service-provider",
        },
        required: true,
      },
      {
        model: db.customer,
        as: "subscriber",
        where: {
          ...condition,
        },
        required: true,
      },
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Service Provider Subscription Found");
  }
  return handleSuccess(
    "Service Provider Subscriptions Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};
