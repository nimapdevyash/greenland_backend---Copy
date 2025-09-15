module.exports = (sequelize, DataTypes) => {
  const propertyType = sequelize.define(
    "propertyType",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "property_type",
    }
  );

  return propertyType;
};
