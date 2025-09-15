module.exports = (sequelize, DataTypes) => {
  const propertyView = sequelize.define(
    "propertyView",
    {
      propertyId: {
        type: DataTypes.INTEGER,
      },
      viewerId: {
        type: DataTypes.STRING,
      },
    },
    {
      tableName: "property_view",
    }
  );

  return propertyView;
};
