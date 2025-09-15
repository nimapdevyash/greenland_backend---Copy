const { approval_status_enums } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const documentVerification = sequelize.define(
    "documentVerification",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      propertyId: {
        type: DataTypes.INTEGER,
      },
      serviceProviderId: {
        type: DataTypes.INTEGER,
      },
      documentId: {
        type: DataTypes.INTEGER,
      },
      actionBy: {
        type: DataTypes.INTEGER,
      },
      status: {
        type: DataTypes.ENUM("pending", "verified", "failed"),
        defaultValue: "pending",
      },
    },
    {
      tableName: "document_verification",
    }
  );

  documentVerification.associate = (models) => {
    documentVerification.belongsTo(models.serviceProvider, {
      foreignKey: "serviceProviderId",
      as: "serviceProvider",
    });
    documentVerification.belongsTo(models.fileUpload, {
      foreignKey: "documentId",
      as: "document",
    });
    documentVerification.belongsTo(models.property, {
      foreignKey: "propertyId",
      as: "property",
    });
    documentVerification.belongsTo(models.user, {
      foreignKey: "actionBy",
      as: "reviewer",
    });
  };

  return documentVerification;
};
