const { DataFoundError, NoDataFoundError } = require("./customError");

exports.dataAlreadyExists = ({ data, message }) => {
  if (data) {
    throw new DataFoundError(message);
  }
};

exports.dataNotFound = ({ data, message }) => {
  if (!data) {
    throw new NoDataFoundError(message);
  }
};
