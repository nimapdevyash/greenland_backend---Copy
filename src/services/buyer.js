const commonFunctions = require("../../utils/commonFunctions");
const {
  NoDataFoundError,
  BadRequestError,
  InternalServerError,
  ForbiddenError,
} = require("../../utils/customError");
const sendEmail = require("../../utils/emailService");
const { property_listing_type_enums } = require("../../utils/enums");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");
const moment = require("moment");

exports.fetchMyInterestedProperties = async (id, query) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  // ----> Need to remove Attributes which are not needed.
  const result = await commonFunctions.findAll(db.propertyPurchaseRequest, {
    condition: { buyerId: id, type: property_listing_type_enums.sell },
    include: [
      {
        model: db.property,
        as: "property",
        include: [
          {
            model: db.address,
            as: "address",
            attributes: {
              exclude: ["deletedAt"],
            },
          },
        ],
      },
      {
        model: db.customer,
        as: "buyer",
        attributes: ["id", "firstName", "lastName"],
      },
      {
        model: db.customer,
        as: "seller",
        attributes: ["id", "firstName", "lastName"],
      },
    ],
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No My Interest Properties Found");
  }
  return handleSuccess(
    "Fetched My Interested Properties Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchInterestedProperties = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.propertyPurchaseRequest, {
    condition: { type: property_listing_type_enums.sell },
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Interested Properties Found");
  }
  return handleSuccess(
    "Fetch Interested Properties Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchInterestedPropertiesById = async (id) => {
  const result = await commonFunctions.findByPk(db.propertyPurchaseRequest, id, { raw: false });
  if (!result) {
    throw new BadRequestError(
      `No interested properties found with this id ${id}`
    );
  }
  return handleSuccess("Fetch interested properties Successfully", result);
};

exports.insertPropertyInterest = async (propertyId, data, buyerId) => {
  const checkIfPropertyExist = await commonFunctions.findByPk(
    db.property,
    propertyId,
    {
      include: [
        {
          model: db.customer,
          as: "owner",
          attributes: ["firstName","lastName","email","mobile"]
        },
      ],
    }
  );
  if (!checkIfPropertyExist) {
    throw new BadRequestError("No Property Found");
  }
  if (checkIfPropertyExist.ownerId === buyerId) {
    throw new BadRequestError("You cannot show interest for your own property");
  }
  const checkIfPropertyPurchaseRequestExist = await commonFunctions.findOne(
    db.propertyPurchaseRequest,
    {
      condition: {
        buyerId,
        sellerId: checkIfPropertyExist.ownerId,
        propertyId,
      },
    }
  );
  if (checkIfPropertyPurchaseRequestExist) {
    throw new BadRequestError(
      "You have already shown interest for this property"
    );
  }
  const body = {
    propertyId,
    sellerId: checkIfPropertyExist.ownerId,
    buyerId,
    type: property_listing_type_enums.sell,
    contactMessage: data.contactMessage,
    visitDate: data.visitDate,
  };
  const result = await commonFunctions.create(db.propertyPurchaseRequest, body);
  if (!result) {
    throw new InternalServerError();
  }
  const { owner, name: propertyTitle } = checkIfPropertyExist || {};
  const sellerName = `${owner?.firstName || ""} ${
    owner?.lastName || ""
  }`.trim();
  const sellerEmail = owner?.email;

  const emailTemplateForBuyerInterest = await commonFunctions.findOne(
    db.emailTemplate,
    {
      condition: { name: "buyerInterest" },
    }
  );

  if (emailTemplateForBuyerInterest && sellerEmail) {
    const html = emailTemplateForBuyerInterest.html
      .replace("<<sellerName>>", sellerName)
      .replace("<<propertyTitle>>", propertyTitle);

    sendEmail({
      to: sellerEmail,
      subject: emailTemplateForBuyerInterest.subject,
      html,
    });
  }

  const emailTemplateForPropertyVisit = await commonFunctions.findOne(
    db.emailTemplate,
    {
      condition: { name: "propertyVisit" },
    }
  );

  if (emailTemplateForPropertyVisit && sellerEmail) {
    const visitDateFormatted = moment(data.visitDate).format("YYYY-MM-DD");
    const visitTimeFormatted = moment(data.visitDate).format("hh:mm:ss");

    const subject = emailTemplateForPropertyVisit.subject.replace(
      "<<propertyTitle>>",
      propertyTitle
    );

    const html = emailTemplateForPropertyVisit.html
      .replace("<<sellerName>>", sellerName)
      .replace("<<propertyTitle>>", propertyTitle)
      .replace("<<visitDate>>", visitDateFormatted)
      .replace("<<visitTime>>", visitTimeFormatted)
      .replace("<<contactMessage>>", data.contactMessage || "");

    sendEmail({
      to: sellerEmail,
      subject,
      html,
    });
  }

  return handleSuccess("Inserted Property Interest Successfully", result);
};

exports.modifyPropertyInterest = async (id, body, userId) => {
  const checkIfPropertyPurchaseRequestExist = await commonFunctions.findByPk(
    db.propertyPurchaseRequest,
    id
  );
  if (!checkIfPropertyPurchaseRequestExist) {
    throw new BadRequestError("Invalid id");
  }
  const property = await commonFunctions.findByPk(
    db.property,
    checkIfPropertyPurchaseRequestExist.propertyId
  );
  if (property.ownerId !== userId) {
    throw new ForbiddenError(
      "You are not allowed to change the property request"
    );
  }
  body.actionBy = userId;
  const result = await commonFunctions.update(
    db.propertyPurchaseRequest,
    { id },
    body,
    { returning: true }
  );
  if (result[0] === 0) {
    throw new InternalServerError();
  }
  return handleSuccess("Modified Property Interested Successfully");
};

exports.removePropertyInterest = async (id) => {
  const result = await commonFunctions.destroy(db.propertyPurchaseRequest, {
    id,
  });
  if (!result) {
    throw new InternalServerError();
  }
  return handleSuccess("Remove Property Interest Successfully");
};

exports.sellProspectDownload = async (userId, propertyId) => {
  const checkIfPropertyExist = await commonFunctions.findByPk(
    db.property,
    propertyId,
    {
      include: [
        {
          model: db.fileUpload,
          as: "bankProspect",
        },
      ],
      raw: false,
    }
  );
  if (!checkIfPropertyExist) {
    throw BadRequestError("Invalid Property Id");
  }
  const checkIfUserShownInterest = await commonFunctions.findOne(
    db.propertyPurchaseRequest,
    { condition: { propertyId, buyerId: userId } }
  );
  if (!checkIfUserShownInterest) {
    throw new ForbiddenError("Not allowed to download the bank prospect");
  }
  if (!checkIfUserShownInterest.isDownloadedSellProspect) {
    const result = await commonFunctions.update(
      db.propertyPurchaseRequest,
      { id: checkIfUserShownInterest.id },
      { isDownloadedSellProspect: true },
      { returning: true }
    );
    if (result[0] === 0) {
      throw new InternalServerError();
    }
  }

  return handleSuccess("Sell Prospect Downloaded Successfully", {
    filePath: checkIfPropertyExist?.bankProspect?.url || null,
  });
};

exports.fetchMyInterestedServices = async (id, query) => {
  const { page, limit, offset } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.serviceInterest, {
    condition: { buyerId: id },
    limit,
    offset,
    include: [
      {
        model: db.serviceProvider,
        as: "serviceProvider",
        include: [
          {
            model: db.customer,
            as: "provider"
          }
        ]
      }
    ]
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No My Interest Services Found");
  }
  return handleSuccess(
    "Fetched My Interested Services Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.insertServiceInterest = async (serviceProviderId, buyerId) => {
  const checkIfExistServiceProvider = await commonFunctions.findByPk(
    db.serviceProvider,
    serviceProviderId
  );
  if (!checkIfExistServiceProvider) {
    throw new BadRequestError("Invalid Id");
  }
  if (checkIfExistServiceProvider.providerId === buyerId) {
    throw new BadRequestError("You cannot show interest for your service");
  }
  const checkIfExistServiceInterest = await commonFunctions.findOne(
    db.serviceInterest,
    { condition: { serviceProviderId, buyerId } }
  );
  if (checkIfExistServiceInterest) {
    throw new BadRequestError(
      "You have already shown interest for this service"
    );
  }
  const result = await commonFunctions.create(db.serviceInterest, {
    serviceProviderId,
    buyerId,
  });
  if (!result) {
    throw new InternalServerError();
  }
  const customerRecord = await commonFunctions.findByPk(
    db.customer,
    checkIfExistServiceProvider.providerId
  );
  const emailTemplate = await commonFunctions.findOne(db.emailTemplate, {
    condition: { name: "serviceProviderInterest" },
  });
  if (customerRecord && emailTemplate) {
    emailTemplate.html = emailTemplate.html
      .replace(/<<name>>/g, customerRecord.name)
      .replace(/<<businessName>>/g, checkIfExistServiceProvider.businessName);
    sendEmail({
      to: customerRecord.email,
      subject: emailTemplate.subject,
      html: customerRecord.html,
    });
  }
  return handleSuccess("Service Interest inserted Successfully", result);
};
