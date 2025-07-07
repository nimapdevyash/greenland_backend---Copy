const tableNames = require("../../utils/tableNames");
const { sequelize } = require("../../config/db");
const { DataTypes } = require("sequelize");

const UserToken = sequelize.define(tableNames.userToken, {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  token: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
});

module.exports = UserToken;
