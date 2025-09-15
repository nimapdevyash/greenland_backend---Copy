const { subscription_plan_type, subscription_plan_history_action_types_enums } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const subscriptionPlanHistory = sequelize.define("subscriptionPlanHistory", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    planId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(...Object.values(subscription_plan_type)),
    },
    duration :{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    amount: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
    },
    commissionRate: {
        type: DataTypes.DECIMAL(10,2),
    }, 
    actionType: {
        type: DataTypes.ENUM(...Object.values(subscription_plan_history_action_types_enums)),
    }
  },{
    tableName:"subscription_plan_history"
  });
  subscriptionPlanHistory.associate = (models) => {
    subscriptionPlanHistory.belongsTo(models.subscriptionPlan, { foreignKey: "planId", as: "subscriptionPlan" })
  }
  return subscriptionPlanHistory;
};
