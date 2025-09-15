const moment = require("moment");
const {
  subscription_status_enums,
  payment_status_enums,
} = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const subscription = sequelize.define("subscription", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    subscriptionPlanId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    subscriberId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    taxAmount: {
      type: DataTypes.DECIMAL(10, 2),
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    paymentStatus: {
      type: DataTypes.ENUM(...Object.values(payment_status_enums)),
      defaultValue: payment_status_enums.initiated,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(subscription_status_enums)),
      defaultValue: subscription_status_enums.active,
    },
  });

  subscription.associate = (models) => {
    subscription.belongsTo(models.subscriptionPlan, { foreignKey: "subscriptionPlanId", as: "subscriptionPlan" });
    subscription.belongsTo(models.customer, { foreignKey: "subscriberId", as: "subscriber" });
  };

  return subscription;
};
