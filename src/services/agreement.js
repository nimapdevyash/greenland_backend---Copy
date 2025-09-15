const {
  generatePurchaseAgreement,
} = require("../../utils/agreements/generatePurchaseAgreement");
const commonFunctions = require("../../utils/commonFunctions");
const {
  BadRequestError,
  InternalServerError,
  NoDataFoundError,
} = require("../../utils/customError");
const sendEmail = require("../../utils/emailService");
const { agreement_status } = require("../../utils/enums");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

exports.createAgreement = async (id) => {
  return b.sequelize.transaction(async transaction => {
    const checkIfPropertyPurchaseRequestExist = await commonFunctions.findOne(
      db.propertyPurchaseRequest,
      {
        include: [
          {
            model: db.property,
            as: "property",
            attributes: ["finalPrice","propertyName", "deposit"],
            include: [
              {
                model: db.address,
                as: "address",
                attributes: [
                  "stateName",
                  "cityName",
                  "mainAddress1",
                  "mainAddress2",
                ],
              },
              {
                model: db.amenities,
                as: "propertyAmenities",
                attributes: ["name", "description"],
              },
              {
                model: db.propertyType,
                as: "propertyType",
                attributes: ["name"],
              },
            ],
          },
          {
            model: db.customer,
            as: "buyer",
            attributes: ["firstName", "lastName", "email"],
            include: {
              model: db.address,
              as: "address",
              attributes: [
                "stateName",
                "cityName",
                "mainAddress1",
                "mainAddress2",
              ],
            },
          },
          {
            model: db.customer,
            as: "seller",
            attributes: ["firstName", "lastName", "email"],
            include: {
              model: db.address,
              as: "address",
              attributes: [
                "stateName",
                "cityName",
                "mainAddress1",
                "mainAddress2",
              ],
            },
          },
        ],
        condition: { id, status: agreement_status.approved },
      }
    );
    if (!checkIfPropertyPurchaseRequestExist) {
      throw new BadRequestError(
        "Either Property Purchase Request Does not exist or status not approved yet"
      );
    }
    const propertyData = await checkIfPropertyPurchaseRequestExist.get({
      plain: true,
    });
    const checkIfExistAgreement = await commonFunctions.findOne(db.agreement, {
      condition: {
        propertyPurchaseRequestId: checkIfPropertyPurchaseRequestExist.id,
      },
    });
    if (checkIfExistAgreement) {
      throw new BadRequestError("Agreement Already Exist");
    }
    /// Function to generate an agreement ----> In progress
    const { url, mimeType, extension } = await generatePurchaseAgreement(
      propertyData
    );
    const fileData = await commonFunctions.create(
      db.fileUpload,
      { url, extension, mimeType },
      false,
      transaction
    );

    const body = {
      buyerId: checkIfPropertyPurchaseRequestExist.buyerId,
      documentId: fileData.id,
      sellerId: checkIfPropertyPurchaseRequestExist.sellerId,
      type: checkIfPropertyPurchaseRequestExist.type,
      amount: checkIfPropertyPurchaseRequestExist?.property?.finalPrice,
      propertyPurchaseRequestId: checkIfPropertyPurchaseRequestExist.id,
      propertyId: checkIfPropertyPurchaseRequestExist.propertyId,
    };
    const result = await commonFunctions.create(
      db.agreement,
      body,
      false,
      transaction
    );
    const mailTemplate = await commonFunctions.findOne(db.emailTemplate, {
      condition: { name: "agreement" },
    });
    if (mailTemplate) {
      const address = `${
        propertyData?.property?.address?.mainAddress1 || "No Address"
      } ${propertyData?.property?.address?.mainAddress2 || ""}`.trim();

      const replacements = {
        name: propertyData?.buyer?.firstName || "No Name",
        propertyAddress: address || "No Address",
        agreementURL: `${process.env.BASE_URL}${url}`,
      };

      const applyReplacements = (html, values) =>
        html
          .replace("<<name>>", values.name)
          .replace("<<propertyAddress>>", values.propertyAddress)
          .replace("<<agreementURL>>", values.agreementURL);

      const buyerHtml = applyReplacements(mailTemplate.html, replacements);
      sendEmail({
        to: propertyData?.buyer?.email,
        subject: mailTemplate.subject,
        html: buyerHtml,
      });

      const sellerHtml = buyerHtml.replace(
        replacements.name,
        propertyData?.seller?.firstName || "No Name"
      );
      sendEmail({
        to: propertyData?.seller?.email,
        subject: mailTemplate.subject,
        html: sellerHtml,
      });
    }
    return handleSuccess("Agreement Created Successfully", result);
  })
};

exports.fetchAgreement = async (query) => {
  const { page, offset, limit } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  if (!query.type) {
    throw new BadRequestError("Type is required");
  }
  const condition = { type: query.type };
  if (query.status) {
    condition["status"] = query.status;
  }

  const search = query.search;
  const where = {
    ...condition,
    ...(search && {
      [Op.or]: [
        { "$buyer.firstName$": { [Op.iLike]: `%${search}%` } },
        { "$buyer.lastName$": { [Op.iLike]: `%${search}%` } },
        { "$buyer.email$": { [Op.iLike]: `%${search}%` } },
        { "$seller.firstName$": { [Op.iLike]: `%${search}%` } },
        { "$seller.lastName$": { [Op.iLike]: `%${search}%` } },
        { "$seller.email$": { [Op.iLike]: `%${search}%` } },
      ],
    }),
  };
  // ------>> Need to Removed Unnecessary attributes from here.
  const result = await commonFunctions.findAll(db.agreement, {
    where,
    include: [
      {
        model: db.customer,
        as: "buyer",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.customer,
        as: "seller",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.fileUpload,
        as: "document",
        attributes: ["id","url"]
      },
      {
        model: db.property,
        as: "property",
        attributes: ["id"],
        required: query.propertyType ? true : false,
        include: [
          {
            model: db.propertyType,
            as: "propertyType",
            where: query.propertyType ? { id: query.propertyType } : {},
            required: query.propertyType ? true : false,
          },
        ],
      },
    ],
    limit,
    offset,
  });

  if (result.count === 0) {
    throw new NoDataFoundError("No Agreement Found");
  }
  return handleSuccess(
    "Agreement Fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchAgreementById = async (id) => {
    // ------>> Need to Removed Unnecessary attributes from here.
  const result = await commonFunctions.findByPk(db.agreement, {
    condition: { id },
    include: [
      {
        model: db.customer,
        as: "buyer",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.customer,
        as: "seller",
        attributes: ["firstName","lastName","email","mobile"]
      },
      {
        model: db.fileUpload,
        as: "document",
        attributes: ["id","url"]
      },
      {
        model: db.property,
        as: "property",
      },
    ],
    raw: false,
  });

  if (!result) {
    throw new BadRequestError(`No Agreement Associated with this ${id}`);
  }
  return handleSuccess("Agreement Fetched Successfully", result);
};

exports.modifyAgreementById = async (id, body) => {
  const result = await commonFunctions.update(db.agreement, { id }, body, {
    returning: true,
  });
  if (result[0] === 0) {
    throw new InternalServerError();
  }
  return handleSuccess("Modified Agreement Successfully");
};

exports.removeAgreementById = async (id) => {
  const result = await commonFunctions.destroy(db.agreement, { id });
  if (!result) {
    throw new InternalServerError();
  }
  return handleSuccess("Remove Agreement Successfully");
};
