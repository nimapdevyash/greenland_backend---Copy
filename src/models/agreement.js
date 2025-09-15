const { agreement_status } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const agreement = sequelize.define("agreement", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    propertyPurchaseRequestId: {
        type: DataTypes.INTEGER,
    },
    sellerId: {
      type: DataTypes.INTEGER,
    },
    buyerId: {
      type: DataTypes.INTEGER,
    },
    payment: {
        type: DataTypes.DECIMAL(10,2),
    },
    documentId: {
      type: DataTypes.INTEGER,
    },
    isBuyerSign: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isSellerSign: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    actionBy: {
      type: DataTypes.INTEGER,
    },
    type: {
      type: DataTypes.ENUM('sell','rental'),
    },
    status: {
      type: DataTypes.ENUM(...Object.values(agreement_status)),
      defaultValue: agreement_status.initiated,
    },
    rejectionReason: {
        type: DataTypes.STRING,
    },
    propertyId: {
     type: DataTypes.INTEGER,
    },
  },
{
    tableName: 'agreement'
});

  agreement.associate = (models) => {
    agreement.belongsTo(models.customer, { 
      foreignKey: 'sellerId',
      as: 'seller'
    });
    agreement.belongsTo(models.customer, { 
      foreignKey: 'buyerId',
      as: 'buyer'
    });
    agreement.belongsTo(models.fileUpload, { 
      foreignKey: 'documentId',
      as: 'document'
    });
    agreement.belongsTo(models.property, {
        foreignKey: 'propertyId',
        as: 'property',
    });
    agreement.belongsTo(models.user, {
        foreignKey: 'actionBy',
        as: 'action',
    });
    agreement.belongsTo(models.propertyPurchaseRequest, {
        foreignKey: 'propertyPurchaseRequestId',
        as: 'propertyPurchaseRequest'
    })
  }
  return agreement;
}