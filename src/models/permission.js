const { DataTypes } = require("sequelize");
const tableNames = require("../../utils/tableNames");
const { httpMethod_enums } = require("../../utils/enums");
const { sequelize } = require("../../config/db");

const Permission = sequelize.define(tableNames.permission, {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  actionName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  baseUrl: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  path: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  method: {
    type: DataTypes.ENUM(...Object.values(httpMethod_enums)),
    allowNull: false,
  },
});

module.exports = Permission;
