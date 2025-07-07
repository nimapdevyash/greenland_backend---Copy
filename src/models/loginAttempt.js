const { DataTypes } = require("sequelize");
const tableNames = require("../../utils/tableNames");
const { sequelize } = require("../../config/db");

const LoginAttempt = sequelize.define(tableNames.loginAttempt, {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  customerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  totalAttempts: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  blockedUntil: {
    type: DataTypes.DATE,
  },
  mobileNumber: {
    type: DataTypes.STRING,
  },
});
module.exports = LoginAttempt;
