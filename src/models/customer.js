const bcrypt = require("bcrypt");
const constants = require("../../utils/constants");
const { account_status_enums } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const customer = sequelize.define("customer", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    firstName: {
      type: DataTypes.STRING(50),
    },
    lastName: {
      type: DataTypes.STRING(50),
    },
    addressId: {
      type: DataTypes.INTEGER,
    },
    mobile: {
      type: DataTypes.STRING(50),
    },
    email: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    mitId: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    languageId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    emailVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    mobileVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(account_status_enums)),
      defaultValue: account_status_enums.active,
    },
    registrationId: {
      type: DataTypes.STRING(50),
      unique: true
    },
    bankDetailId: {
      type: DataTypes.INTEGER,
    },
    advisorDetailId: {
      type: DataTypes.INTEGER,
    },
    suspensionReason: {
      type: DataTypes.TEXT
    }
  });

  customer.associate = (models) => {
    customer.hasMany(models.otp, { foreignKey: "customerId", as: "customer" });
    customer.hasMany(models.property, { foreignKey: "ownerId", as: "properties" });
    customer.hasMany(models.rent, { foreignKey: "renteeId", as: "rentees"});
    customer.hasMany(models.propertyPurchaseRequest , {foreignKey: "buyerId" , as: "requestedPurchases"});
    customer.hasMany(models.serviceInterest, { foreignKey: "buyerId", as: "interestedService" });
    customer.hasMany(models.serviceProvider, { foreignKey: "providerId" , as: "serviceProviders" });
    customer.hasMany(models.report , {foreignKey: "reporterId" , as: "reports"});

    customer.belongsTo(models.language, { foreignKey: "languageId", as:"language" });
    customer.belongsTo(models.address, { foreignKey: "addressId", as:"address" });
    customer.hasMany(models.subscription, { foreignKey:"subscriberId", as: "subscriptions" });
    customer.belongsTo(models.advisorDetail, { foreignKey: "advisorDetailId", as: "advisorDetail"});
    customer.belongsTo(models.bankDetail, { foreignKey: "bankDetailId", as: "bankDetail"});

    // customer.belongsToMany(models.service, { through: models.serviceProvider, foreignKey: "providerId", otherKey: "serviceId", as: "providedServices" });
  };

  customer.beforeCreate(async (customer) => {
    if (customer.password) {
      const salt = await bcrypt.genSalt(constants.SALT_ROUNDS);
      const hash = await bcrypt.hash(customer.password, salt);
      customer.password = hash;
    }
  });

  customer.beforeUpdate(async (user) => {
    if (user.changed("password")) {
      const salt = await bcrypt.genSalt(constants.SALT_ROUNDS);
      user.password = await bcrypt.hash(user.password, salt);
    }
  });

  customer.prototype.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
  };
  return customer;
};
