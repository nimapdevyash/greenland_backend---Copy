const { otpStatus_enums } = require("../../utils/enums");
const tableNames = require("../../utils/tableNames");
const { sequelize } = require("../../config/db");
const { DataTypes } = require("sequelize");

const UserOtp = sequelize.define(tableNames.userOTP, {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  otp: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM(...Object.values(otpStatus_enums)),
    default: otpStatus_enums.pending,
  },
});

module.exports = UserOtp;
