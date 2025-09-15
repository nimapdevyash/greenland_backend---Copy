module.exports = (sequelize, DataTypes) => {
  const report = sequelize.define("report", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    reporterId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    serviceProviderId: {
      type: DataTypes.INTEGER,
    },
    propertyId: {
      type: DataTypes.INTEGER,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  });

  report.associate = (models) => {
    report.belongsTo(models.customer, { foreignKey: "reporterId", as: "reportedBy", });
    report.belongsTo(models.serviceProvider, { foreignKey: "serviceProviderId", as: "reportedServiceProvider", });
    report.belongsTo(models.property, { foreignKey: "propertyId", as: "reportedProperty", });
  };
  return report;
};
