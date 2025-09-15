const commonFunctions = require("../../utils/commonFunctions");
const {
  InternalServerError,
  NoDataFoundError,
  BadRequestError,
} = require("../../utils/customError");
const handleSuccess = require("../../utils/successHandler");
const db = require("../models");

exports.createServiceSpecialization = async (body) => {
  const result = await commonFunctions.create(db.serviceSpecialization, body);
  if (!result) {
    throw new InternalServerError();
  }
  return handleSuccess("Service Specialization created successfully", result);
};

exports.fetchServiceSpecialization = async (query) => {
  const { limit, offset, page } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.serviceSpecialization, {
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No Service Specialization found");
  }
  return handleSuccess(
    "Service Specialization fetched Successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};

exports.fetchServiceSpecializationById = async (id) => {
  const result = await commonFunctions.findByPk(db.serviceSpecialization, id);
  if (!result) {
    throw new BadRequestError("No Service Specializzation found with this id");
  }
  return handleSuccess("Service Specialization fetched successfully", result);
};

exports.modifyServiceSpecializationById = async (id, body) => {
  const result = await commonFunctions.update(
    db.serviceSpecialization,
    { id },
    body
  );
  if (result[0] === 0) {
    throw new InternalServerError();
  }
  return handleSuccess("Modified Service Specialization successfully");
};

exports.removeServiceSpecializationById = async (id) => {
  const result = await commonFunctions.destroy(db.serviceSpecialization, {
    id,
  });
  if (!result) {
    throw new InternalServerError();
  }
  return handleSuccess("Removed Service Specialization Successfully");
};

exports.fetchServiceSpecializationByServiceId = async (serviceId, query) => {
  const { limit, offset, page } = commonFunctions.getPagination({
    page: query.page,
    limit: query.limit,
  });
  const result = await commonFunctions.findAll(db.serviceSpecialization, {
    condition: { serviceId },
    limit,
    offset,
  });
  if (result.count === 0) {
    throw new NoDataFoundError("No service specialization found");
  }
  return handleSuccess(
    "Service Specialization fetched successfully",
    commonFunctions.paginatedResponse({
      page,
      limit,
      totalCount: result.count,
      responses: result.rows,
    })
  );
};
