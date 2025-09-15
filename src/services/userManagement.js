const { Op } = require("sequelize");
const commonFunctions = require("../../utils/commonFunctions");
const { NoDataFoundError, BadRequestError } = require("../../utils/customError");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");
const { account_status_enums, approval_status_enums, property_status_enums } = require("../../utils/enums");
const { custom } = require("joi");

exports.fetchBuyerCustomers = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const andConditions = [
    {
      id: {
        [Op.notIn]: db.Sequelize.literal(
          '(SELECT "owner_id" FROM "property" WHERE "owner_id" IS NOT NULL)'
        ),
      },
    },

    {
      id: {
        [Op.notIn]: db.Sequelize.literal(
          '(SELECT "provider_id" FROM "service_provider" WHERE "provider_id" IS NOT NULL)'
        ),
      },
    },
  ];

  if (query.status) {
    andConditions.push({ status: query.status });
  }

  if (query.search) {
    andConditions.push({
      [Op.or]: [
        { firstName: { [Op.iLike]: `%${query.search}%` } },
        { lastName: { [Op.iLike]: `%${query.search}%` } },
        { email: { [Op.iLike]: `%${query.search}%` } },
      ],
    });
  }
  const result = await db.customer.findAndCountAll({
    where: {
      [Op.and]: andConditions,
    },
    include: [
      {
        model: db.propertyPurchaseRequest,
        as: "requestedPurchases",
      },
      {
        model: db.serviceInterest,
        as: "interestedService",
      },
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Buyer Customers Found");
  }
  return handleSuccess(
    "Buyer Customers Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchSellerCustomers = async (query) => {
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
  const result = await commonFunctions.findAll(db.customer, {
    condition,
    include: [
      {
        model: db.subscription,
        as: "subscriptions",
        order: [["createdAt", "DESC"]],
        include: [
          {
            model: db.subscriptionPlan,
            as: "subscriptionPlan",
            where: {
              type: "seller",
            },
          },
        ],
      },
      {
        model: db.property,
        as: "properties",
        required: true,
        attributes: ["propertyStatus"],
      },
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Seller Customers Found");
  }
  return handleSuccess(
    "Seller Customers Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchServiceProviderCustomers = async ({search , page = 1 , limit = 10 , status}) => {

  const filters = {
    [Op.and] : [
      search && {
        [Op.or]: [
          { firstName: { [Op.iLike]: `%${search}%` } },
          { lastName: { [Op.iLike]: `%${search}%` } },
          { email: { [Op.iLike]: `%${search}%` } },
        ] 
      },
      status && {status},
    ].filter(Boolean),
  }

  const result = await commonFunctions.findAll(db.customer, {
    condition: filters,
    include: [
      {
        model: db.serviceProvider,
        as: "serviceProviders",
        required: true,
        attributes: ["id", "providerId"],
        include: [
          {
            model: db.serviceInterest,
            as: "serviceInterest",
            attributes: ["approvalStatus"],
          },
        ],
        separate: true
      },
      {
        model: db.subscription,
        as: "subscriptions",
        order: [["createdAt", "DESC"]],
        include: [
          {
            model: db.subscriptionPlan,
            as: "subscriptionPlan",
            where: {
              type: "service-provider",
            },
            require: false,
          },
        ],
        require: false,
        separate: true
      },
    ],
    subQuery: true,
    ...commonFunctions.getPagination({limit , page})
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Service Provider Customers Found");
  }
  return handleSuccess(
    "Service Provider Customers Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.approveSuspendCustomerAccount = async ({ customerId, status, suspensionReason }) => {
    return db.sequelize.transaction( async transaction => {

      if(status === account_status_enums.suspended && !suspensionReason) {
        throw new BadRequestError("To Suspend User, suspensioinReason must be Provided");
      }

      const updatedBody = suspensionReason ? {status , suspensionReason} : {status};
      const customerRecord = await commonFunctions.update( db.customer, { id: customerId }, updatedBody, {}, transaction);
      if (customerRecord[0] === 0) throw new NoDataFoundError("Invalid customerId");

      if (status == account_status_enums.active) {
        // add the listed properties and services
        await commonFunctions.update(
          db.property,
          {
            ownerId: customerId,
            approvalStatus: approval_status_enums.approved,
            propertyStatus: property_status_enums.available,
          },
          { isListed: true },
          {},
          transaction
        );
        await commonFunctions.update( db.serviceProvider, { providerId: customerId, status: approval_status_enums.approved }, { isListed: true }, {}, transaction);
      } else {
        // remove the listed properties and services
        await commonFunctions.update( db.property, { ownerId: customerId }, { isListed: false }, {}, transaction);
        await commonFunctions.update( db.serviceProvider, { providerId: customerId }, { isListed: false }, {}, transaction);
      }

      return handleSuccess("Customer Account Status Changed Successfully");
  }) ;
};
