const {
  property_purchase_request_status_enums,
  property_listing_type_enums,
} = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const propertyPurchaseRequest = sequelize.define(
    "propertyPurchaseRequest",
    {
      propertyId: {
        type: DataTypes.INTEGER,
      },
      bankProspectResponseId: {
        type: DataTypes.INTEGER,
      },
      buyerId: {
        type: DataTypes.INTEGER,
      },
      sellerId: {
        type: DataTypes.INTEGER,
      },
      isDownloadedSellProspect: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      status: {
        type: DataTypes.ENUM(
          ...Object.values(property_purchase_request_status_enums)
        ),
        defaultValue: property_purchase_request_status_enums.interested,
      },
      negotiatedPrice: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: null,
      },
      rejectionReason: {
        type: DataTypes.STRING,
      },
      actionBy: {
        type: DataTypes.INTEGER,
      },
      type: {
        type: DataTypes.ENUM(...Object.values(property_listing_type_enums)),
        allowNull: false,
      },
      visitDate: {
        type: DataTypes.DATE,
      },
      contactMessage: {
        type: DataTypes.STRING,
      },
    },
    {
      tableName: "property_purchase_request",
    }
  );


  propertyPurchaseRequest.associate = (models) => {
    propertyPurchaseRequest.belongsTo(models.property, { foreignKey: "propertyId", as: "property"});
    propertyPurchaseRequest.belongsTo(models.customer, { foreignKey: "buyerId", as: "buyer"});
    propertyPurchaseRequest.belongsTo(models.customer, { foreignKey: "sellerId", as: "seller"});
    propertyPurchaseRequest.belongsTo(models.fileUpload, { foreignKey: "bankProspectResponseId", as: "bankProspectResponse"});
    propertyPurchaseRequest.belongsTo(models.user, { foreignKey: "actionBy", as: "action"});
  };
  return propertyPurchaseRequest;
};
