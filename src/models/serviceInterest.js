const { approval_status_enums, service_interest_status } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const serviceInterest = sequelize.define(
    "serviceInterest",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      buyerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      serviceProviderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      approvalStatus: {
        type: DataTypes.ENUM(...Object.values(service_interest_status)),
        defaultValue: service_interest_status.pending,
      },
      rejectionReason: {
        type: DataTypes.STRING,
      },
      unlockedAt: {
        type: DataTypes.DATE
      },
      completedAt: {
        type: DataTypes.DATE
      }
    },
    {
      tableName: "service_interest",
    }
  );
  serviceInterest.associate = (models) => {
    serviceInterest.belongsTo(models.serviceProvider, { foreignKey: "serviceProviderId", as: "serviceProvider" });
    serviceInterest.belongsTo(models.customer, { foreignKey: "buyerId", as:"buyer" });
    serviceInterest.hasOne(models.order, { foreignKey: "serviceInterestId", as: "serviceInterest" })
    serviceInterest.hasOne(models.tempOrder, { foreignKey: "serviceInterestId", as: "tempServiceInterest"});
  };
  return serviceInterest;
};
