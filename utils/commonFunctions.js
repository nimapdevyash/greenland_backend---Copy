const crypto = require('crypto');
const { NoDataFoundError, DataFoundError } = require('./customError');
const { expression } = require('joi');

/**
 * Creates a new record (or bulk creates) in the database.
 * @param {Model} model - Sequelize model on which to perform the operation.
 * @param {Object|Array} body - Data to insert. Pass an array for bulk insert.
 * @param {boolean} [isBulk=false] - Whether to perform bulkCreate instead of create.
 * @param {Object|null} [transaction=null] - Sequelize transaction object, if any.
 * @returns {Promise<Object|Array>} The created record(s).
 */
exports.create = async (model, body, isBulk = false, transaction = null) => {
  const options = transaction ? { transaction } : {};
  return isBulk
    ? await model.bulkCreate(body, options)
    : await model.create(body, options);
};

/**
 * Finds a single record based on condition and options.
 * @param {Model} model - Sequelize model.
 * @param {Object} [options={}] - Query options.
 * @param {Object} [options.condition] - Sequelize `where` clause.
 * @param {Array} [options.include] - Sequelize include array for associations.
 * @param {Array} [options.attributes] - Array of fields to select.
 * @param {boolean} [options.raw=false] - If true, returns plain objects instead of Sequelize instances.
 * @param {boolean} [options.distinct=false] - If true, ensures distinct rows.
 * @returns {Promise<Object|null>} The found record or null.
*/
exports.findOne = async (model, options = {}) => {
  const { condition, include, attributes, raw = false, distinct = false } = options;

  const fetchedRecord = await model.findOne({
    where: condition,
    ...(include && { include: include }),
    ...(attributes && { attributes: attributes }),
    distinct,
    raw,
  });
  return fetchedRecord;
};

/**
 * Updates records matching the given condition.
 * @param {Model} model - Sequelize model.
 * @param {Object} condition - Sequelize `where` clause for selecting rows to update.
 * @param {Object} updatedBody - Data to update.
 * @param {Object} [options] - Additional Sequelize update options.
 * @param {boolean} [options.returning=false] - If true, returns updated rows.
 * @param {boolean} [options.individualHooks=true] - If true, runs hooks for each updated row.
 * @returns {Promise<Array>} Number of affected rows and (optionally) updated records.
 */
exports.update = async (model, condition, updatedBody, options, transaction = null) => {
  const returning = options ? options.returning : false;
  const individualHooks = options ? options.individualHooks : true;
  const transactions = transaction ? { transaction } : {};

  const updateRecord = await model.update(
    updatedBody,
    {
      where: condition,
      returning,
      individualHooks
    },
    transactions,
  );
  return updateRecord;
};

/**
 * Deletes records based on condition.
 * @param {Model} model - Sequelize model.
 * @param {Object} condition - Sequelize `where` clause.
 * @param {boolean} [force=false] - If true, performs hard delete; otherwise soft delete (if supported).
 * @param {Transaction} [transaction=null] - Sequelize transaction object.
 * @returns {Promise<number>} Number of deleted rows.
 */
exports.destroy = async (model, condition, force = false, transaction = null) => {
  const options = { where: condition, force };

  if (transaction) {
    options.transaction = transaction;
  }

  const deletedRecord = await model.destroy(options);
  return deletedRecord;
};


/**
 * Retrieves and counts all records with pagination and optional filtering.
 * @param {Model} model - Sequelize model.
 * @param {Object} [options={}] - Query options.
 * @param {Object} [options.condition] - Sequelize `where` clause.
 * @param {Array} [options.attributes] - Fields to select.
 * @param {Array} [options.include] - Sequelize associations to include.
 * @param {Array} [options.group] - Grouping fields.
 * @param {Array} [options.order] - Sorting order.
 * @param {number} [options.limit] - Max records to return.
 * @param {number} [options.offset] - Number of records to skip.
 * @param {Object} [options.transaction] - Sequelize transaction.
 * @param {boolean} [options.nested=true] - Controls nested include output when raw is true.
 * @param {boolean} [options.raw=false] - If true, returns plain objects.
 * @param {boolean} [options.distinct=false] - If true, ensures distinct rows.
 * @param {boolean} [options.subQuery] - Whether to use subqueries for includes.
 * @returns {Promise<Object>} Object containing `rows` and `count`.
 */
exports.findAll = async (model, options = {}) => {
  const { condition, attributes, include, group, order, limit, offset, transaction, nested = true, raw = false, distinct = false, subQuery } = options;
  const fetchedRecord = await model.findAndCountAll({
    ...(condition && { where: condition }),
    ...(attributes && { attributes }),
    ...(include && { include }),
    ...(group && { group }),
    ...(order && { order }),
    ...(limit !== undefined && { limit }),
    ...(offset !== undefined && { offset }),
    ...(transaction && { transaction }),
    ...(!subQuery && subQuery === false ? { subQuery } : {}),
    distinct,
    raw,
    nested
  });

  return fetchedRecord;
};

/**
 * Finds a record by its primary key.
 * @param {Model} model - Sequelize model.
 * @param {number|string} id - Primary key value.
 * @param {Object} [options={}] - Query options.
 * @param {Object} [options.condition] - Additional Sequelize `where` clause.
 * @param {Array} [options.include] - Sequelize associations to include.
 * @param {Array} [options.attributes] - Fields to select.
 * @param {boolean} [options.subQuery] - Whether to use subqueries for includes.
 * @param {boolean} [options.nested=true] - Controls nested include output when raw is true.
 * @param {boolean} [options.raw=true] - If true, returns plain objects.
 * @returns {Promise<Object|null>} The found record or null.
 */
exports.findByPk = async (model, id, options = {}) => {
  const { condition, include, attributes, subQuery, nested = true, raw = true } = options;

  const fetchedRecord = await model.findByPk(id, {
    ...(condition && { where: condition }),
    ...(include && { include: include }),
    ...(attributes && { attributes: attributes }),
    ...(!subQuery && subQuery === false ? { subQuery } : {}),
    raw,
    nested
  });
  return fetchedRecord;
};

/**
 * Counts records based on condition.
 * @param {Model} model - Sequelize model.
 * @param {Object} [options={}] - Query options.
 * @param {Object} [options.condition] - Sequelize `where` clause.
 * @returns {Promise<number>} The count of matching records.
 */
exports.count = async (model, options = {}) => {
  const { condition } = options;

  const count = await model.count({
    where: condition,
  });
  return count ? count : 0;
};

/**
 * Wraps async functions for error handling in Express.
 * @param {Function} fn - Async function to wrap.
 * @returns {Function} Wrapped function that catches errors and passes to next().
 */
exports.errorWrapper =
  (fn) =>
    (...args) =>
      fn(...args).catch(args[2]);

/**
 * Generates a 6-digit secure random OTP as a string.
 * @returns {string} OTP string.
 */
exports.generateSecureOTP = () => crypto.randomInt(100000, 1000000).toString();

/**
 * Calculates pagination offset and limit.
 * @param {number} page - Current page number.
 * @param {number} limit - Number of records per page.
 * @returns {Object} Pagination info { offset, limit, page }.
 */
exports.getPagination = ({ page = 1, limit = 10 }) => {
  const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
  return { offset, limit: parseInt(limit, 10), page };
};

/**
 * Throws DataFoundError if data already exists.
 * @param {*} data - Data to check.
 * @param {string} message - Error message if data exists.
 */
exports.dataAlreadyExists = ({ data, message }) => {
  if (data) {
    throw new DataFoundError(message);
  }
};

/**
 * Throws NoDataFoundError if data is not found.
 * @param {*} data - Data to check.
 * @param {string} message - Error message if data does not exist.
 */
exports.dataNotFound = ({ data, message }) => {
  if (!data) {
    throw new NoDataFoundError(message);
  }
};

exports.paginatedResponse = ({ page, limit, totalCount, responses }) => {
  return {
    page: Number(page),
    limit: Number(limit),
    totalCount,
    totalPages: Math.ceil(totalCount / limit),
    responses
  };
};

exports.toBool = (val) =>
  ["true", "1", "yes"].includes(String(val).toLowerCase());

