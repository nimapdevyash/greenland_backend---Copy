const httpStatus = require("http-status");

class CustomError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
  }
}

class ValidationError extends CustomError {
  constructor(message = "Validation Error") {
    super(message, httpStatus.status.BAD_REQUEST); 
  }
}

class NoDataFoundError extends CustomError {
  constructor(message = "No Data Found") {
    super(message, httpStatus.status.OK); // this should not be 404
  }
}

class DataFoundError extends CustomError {
  constructor(message = "Data Found") {
    super(message, httpStatus.status.CONFLICT); 
  }
}

class BadRequestError extends CustomError {
  constructor(message = "Bad Request") {
    super(message, httpStatus.status.BAD_REQUEST); 
  }
}

class InternalServerError extends CustomError {
  constructor(message = "Internal Server Error") {
    super(message, httpStatus.status.INTERNAL_SERVER_ERROR);
  }
}

class UnauthorizedError extends CustomError {
  constructor(message = "Unauthorized") {
    super(message, httpStatus.status.UNAUTHORIZED);
  }
}

class ForbiddenError extends CustomError {
  constructor(message = "Forbidden") {
    super(message, httpStatus.status.FORBIDDEN);
  }
}

class UnprocessableEntityError extends CustomError {
  constructor(message = "Unprocessable Entity") {
    super(message, httpStatus.status.UNPROCESSABLE_ENTITY);
  }
}

module.exports = {
  CustomError,
  ValidationError,
  NoDataFoundError,
  BadRequestError,
  InternalServerError,
  UnauthorizedError,
  ForbiddenError,
  UnprocessableEntityError,
  DataFoundError,
};
