const { Op } = require("sequelize");
const commonFunctions = require("../../utils/commonFunctions");
const db = require("../models");
const handleSuccess = require("../../utils/successHandler");
const {
  approval_status_enums,
  subscription_status_enums,
  property_status_enums,
  payment_status_enums,
} = require("../../utils/enums");
const { NoDataFoundError } = require("../../utils/customError");
const moment = require("moment");

exports.fetchTotalUsers = async (query) => {
  const result = await commonFunctions.count(db.customer, {
    condition: { createdAt: { [Op.gte]: query.date }, isVerified: true },
  });
  return handleSuccess("Total Users Fetched Successfully", result);
};

exports.fetchTotalServices = async (query) => {
  const result = await commonFunctions.count(db.serviceProvider, {
    condition: {
      createdAt: { [Op.gte]: query.date },
      approvalStatus: approval_status_enums.approved,
    },
  });
  return handleSuccess("Total Services Fetched Successfully", result);
};

exports.fetchTotalProperties = async (query) => {
  const result = await commonFunctions.count(db.property, {
    condition: { createdAt: { [Op.gte]: query.date }, isListed: true },
  });
  return handleSuccess("Total Properties Fetched Successfully", result);
};

exports.fetchTotalSubscribedUsers = async (query) => {
  const result = await commonFunctions.count(db.subscription, {
    condition: {
      createdAt: { [Op.gte]: query.date },
      status: subscription_status_enums.active,
    },
  });
  return handleSuccess("Total Subscribers Fetched Successfully", result);
};

exports.fetchTotalRevenue = async (query) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.order, {
    condition: {
      createdAt: { [Op.gte]: query.date },
      paymentStatus: payment_status_enums.paid,
    },
    attributes: [
      [
        db.sequelize.fn("SUM", db.sequelize.col("total_amount")),
        "totalRevenue",
      ],
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Revenue Found");
  }
  return handleSuccess(
    "Total Revenue Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchMostUsedServices = async (query) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.service, {
    attributes: [
      "id",
      "name",
      [
        db.sequelize.fn(
          "COUNT",
          db.sequelize.col("serviceProviders->serviceInterest.id")
        ),
        "totalInterests",
      ],
      [
        db.sequelize.fn(
          "SUM",
          db.sequelize.literal(
            `CASE WHEN "serviceProviders->serviceInterest"."approval_status" = 'COMPLETED' THEN 1 ELSE 0 END`
          )
        ),
        "completedCount",
      ],
      [
        db.sequelize.literal(`CASE 
      WHEN COUNT("serviceProviders->serviceInterest"."id") = 0 THEN 0
      ELSE ROUND(
        SUM(CASE WHEN "serviceProviders->serviceInterest"."approval_status" = 'COMPLETED' THEN 1 ELSE 0 END) * 100.0
        / COUNT("serviceProviders->serviceInterest"."id")
      ) 
    END`),
        "completionRate",
      ],
    ],
    include: [
      {
        model: db.serviceProvider,
        as: "serviceProviders",
        attributes: [],
        required: false,
        include: [
          {
            model: db.serviceInterest,
            as: "serviceInterest",
            attributes: [],
            required: false,
          },
        ],
      },
    ],
    group: ["service.id"],
    limit,
    offset,
    order: [[db.sequelize.literal('"totalInterests"'), "DESC"]],
    subQuery: false,
  });

  if (result.rows.length === 0) {
    throw new NoDataFoundError("No service stats found");
  }
  return handleSuccess(
    "Service Stats fetched successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.rows.length,
      responses: result.rows,
    })
  );
};

exports.fetchTopSellers = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.property, {
    condition: {
      createdAt: { [Op.gte]: query.date },
      propertyStatus: property_status_enums.sold,
    },
    attributes: [
      "ownerId",
      [db.sequelize.fn("SUM", db.sequelize.col("final_price")), "totalPrice"],
      [db.sequelize.fn("COUNT", db.sequelize.col("property.id")), "totalSold"],
    ],
    include: [
      {
        model: db.customer,
        as: "owner",
        attributes: ["firstName", "lastName"],
      },
    ],
    group: ["ownerId", "owner.id"],
    order: [[db.sequelize.literal('"totalSold"'), "DESC"]],
    limit,
    offset,
  });

  if (result.rows.length === 0) {
    throw new NoDataFoundError("No Top Sellers Found");
  }
  return handleSuccess(
    "Fetched Top Sellers Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.rows.length,
      responses: result.rows,
    })
  );
};

exports.fetchSalesOverview = async (query) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const monthObj = calcDates(query);
  const attributes = [
  "type",
  ...Object.keys(monthObj).map(monthKey => ([
    db.sequelize.fn(
      "SUM",
      db.sequelize.literal(
        `CASE 
           WHEN "subscriptionPlans"."created_at" 
           BETWEEN '${monthObj[monthKey].startDate}' AND '${monthObj[monthKey].endDate}' 
           THEN "subscriptionPlans"."total_amount" ELSE 0 
         END`
      )
    ),
    monthKey
  ]))
];
  const result = await commonFunctions.findAll(db.subscriptionPlan, {
    attributes,
    include: [
      {
        model: db.subscription,
        as: "subscriptionPlans",
        attributes: [],
        where: {
          status: subscription_status_enums.active,
        },
        required: true,
      },
    ],
    group: ["subscriptionPlan.type","subscriptionPlan.id"],
    limit,
    offset,
    subQuery: false,
  });

  if (result.rows.length === 0) {
    throw new NoDataFoundError("No Sales Overview Found");
  }
  return handleSuccess(
    "Sales Overview fetched successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.rows.length,
      responses: result.rows,
    })
  );
};

function calcDates(query){
  const arr = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"]
  const obj = {};
  const momentDate = moment(query.date);

  let count =0;
  while(count<12){
    obj[arr[count]] = {};
    obj[arr[count]]["startDate"] = momentDate.clone().add(count,"months").format("YYYY-MM-DD");
    obj[arr[count]]["endDate"] = momentDate.clone().add(count,"months").endOf("month").format("YYYY-MM-DD");
    count++;
  };
  return obj;
}
