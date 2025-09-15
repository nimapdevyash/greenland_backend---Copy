const { object } = require("joi");
const { furnished_type_enums, approval_status_enums, property_listing_type_enums, property_status_enums } = require("../../utils/enums");

module.exports = (sequelize, DataTypes) => {
  const property = sequelize.define("property", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    ownerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    propertyName: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    propertyTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    addressId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    carpetArea: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
    },
    age: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    maintenancePrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    finalPrice: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: null,
    },
    bankProspectId: {
      type: DataTypes.INTEGER,
    },
    brokerageTemplateId : {
      type: DataTypes.INTEGER,
    },
    condition: {
      type: DataTypes.STRING, 
    },
    remarks: {
      type: DataTypes.STRING,
    },  
    furnishedType: {
      type: DataTypes.ENUM(...Object.values(furnished_type_enums)),
      defaultValue: furnished_type_enums.notFurnished,
    },
    isListed: {
      type: DataTypes.BOOLEAN,
      defaultValue: true, //TODO: this should defualt to false
    },
    rejectionReason: {
      type: DataTypes.STRING(100),
      defaultValue: null,
    },
    rentDurationInMonts: {
      type: DataTypes.INTEGER,
    },
    deposit: {
      type: DataTypes.DECIMAL(10, 2),
    },
    rentPerMonth: {
      type: DataTypes.DECIMAL(10, 2),
    },
    actionBy: {
      type: DataTypes.INTEGER,
    },
    availability: {
      type: DataTypes.DATEONLY,
    },
    listingType: {
      type: DataTypes.ENUM(...Object.values(property_listing_type_enums)),
      defaultValue: property_listing_type_enums.sell,
    },
    approvalStatus: {
      type: DataTypes.ENUM(...Object.values(approval_status_enums)),
      defaultValue: approval_status_enums.pending,
    },
    propertyStatus: {
      type: DataTypes.ENUM(...Object.values(property_status_enums)),
      defaultValue: property_status_enums.available,
    },
    numberOfRooms: {
      type: DataTypes.INTEGER,
    },
    numberOfBathrooms: {
      type: DataTypes.INTEGER,
    },
    isSuspended: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    suspensionReason: {
      type: DataTypes.TEXT
    } 
  });

  property.associate = (models) => {

    property.belongsTo(models.customer, { foreignKey: "ownerId", as: "owner" });
    property.belongsTo(models.user, { foreignKey: "actionBy", as: "reveiwer" });
    property.belongsTo(models.propertyType, { foreignKey: "propertyTypeId", as: "propertyType" });
    property.belongsTo(models.fileUpload , { foreignKey: "bankProspectId", as: "bankProspect" });
    property.belongsTo(models.address, { foreignKey: "addressId", as: "address" });

    property.hasMany(models.propertyPurchaseRequest, { foreignKey: "propertyId", as: "propertyPurchaseRequests" });
    property.hasMany(models.report , {foreignKey: "propertyId" , as: "reports" });

    property.belongsToMany(models.fileUpload , { through: models.media , foreignKey : "propertyId" , otherKey : "mediaId" , as: "propertyMedia"});
    property.belongsToMany(models.fileUpload , { through: models.documentVerification , foreignKey : "propertyId" , otherKey : "documentId" , as: "propertyDocuments"});
    property.belongsToMany(models.amenities , { through: models.propertyAmenity, foreignKey : "propertyId" , otherKey : "amenityId" , as: "propertyAmenities"});
    property.belongsToMany(models.customer, { through: models.propertyView, foreignKey: "propertyId", otherKey: "viewerId", as: "propertyViews" });
  };
  return property;
};
