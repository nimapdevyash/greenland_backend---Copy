const tableNames = require("../../utils/tableNames");
const { sequelize } = require("../../config/db");
const { DataTypes } = require("sequelize");

const Role = sequelize.define(tableNames.role, {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
  },
});

module.exports = Role;
