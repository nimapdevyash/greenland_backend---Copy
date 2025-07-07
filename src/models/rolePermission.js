const tableNames = require("../../utils/tableNames");
const { sequelize } = require("../../config/db");
const { DataTypes } = require("sequelize");

const RolePermission = sequelize.define(tableNames.rolePermission, {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  roleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  permissionId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = RolePermission;
