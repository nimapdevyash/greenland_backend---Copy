const { subscription_plan_type } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const subscriptionPlan = sequelize.define("subscriptionPlan", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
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
    }
  },{
    tableName:"subscription_plan"
  });
  subscriptionPlan.associate = (models) => {
    subscriptionPlan.hasMany(models.subscription, {
      foreignKey: "subscriptionPlanId",
      as: "subscriptionPlans"
    })
  }
  return subscriptionPlan;
};
