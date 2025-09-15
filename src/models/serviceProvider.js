const { approval_status_enums } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const serviceProvider = sequelize.define(
    "serviceProvider",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      providerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      serviceId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      serviceSpecializationId: {
        type: DataTypes.INTEGER,
      },
      businessName: {
        type: DataTypes.STRING(100),
        unique: true,
        alllowNull: false,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },
      approvalStatus: {
        type: DataTypes.ENUM(...Object.values(approval_status_enums)),
        defaultValue: approval_status_enums.pending,
      },
      rejectionReason: {
        type: DataTypes.STRING(256),
      },
      actionBy: {
        type: DataTypes.INTEGER,
      },
      email: {
        type: DataTypes.STRING,
      },
      addressId: {
        type: DataTypes.INTEGER,
      },
      isListed: {
        type: DataTypes.BOOLEAN,
        defaultValue: true, //TODO: this should defualt to false
      },
      isSuspended: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      suspensionReason: {
        type: DataTypes.TEXT
      }
    },
    {
      tableName: "service_provider",
    }
  );

  serviceProvider.associate = (models) => {

    serviceProvider.hasMany(models.media, { foreignKey: "serviceProviderId", as: "serviceProviderMedias"});
    serviceProvider.hasMany(models.serviceInterest, { foreignKey: "serviceProviderId" , as:"serviceInterest" });
    serviceProvider.hasMany(models.report , {foreignKey: "serviceProviderId" , as: "reports"});

    serviceProvider.belongsTo(models.user, { foreignKey: "actionBy", as: "reviewedBy" });
    serviceProvider.belongsTo(models.customer, { foreignKey: "providerId", as: "provider" });
    serviceProvider.belongsTo(models.service , {foreignKey: "serviceId" , as: "providedServices"});
    serviceProvider.belongsTo(models.serviceSpecialization, { foreignKey: "serviceSpecializationId" , as: "serviceSpecialization"});
    serviceProvider.belongsTo(models.address, { foreignKey:"addressId", as:"address" });
  };
  return serviceProvider;
};
