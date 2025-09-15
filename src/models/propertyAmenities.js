module.exports = (sequelize, DataTypes) => {
  const propertyAmenity = sequelize.define(
    "propertyAmenity",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      propertyId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      amenityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      value: {
        type: DataTypes.STRING,
        allowNull: true
      }
    },
    {
      tableName: "property_amenity",
    }
  );


  propertyAmenity.associate = (models) => {
    propertyAmenity.belongsTo(models.property, { foreignKey: "propertyId", as: "property" });
    propertyAmenity.belongsTo(models.amenities , {foreignKey: "amenityId" , as: "amenity"});
  };

  return propertyAmenity;
};
