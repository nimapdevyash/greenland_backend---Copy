module.exports = (sequelize, DataTypes) => {
  const propertyHistory = sequelize.define(
    "propertyHistory",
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
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      finalPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      propertyTax: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
    },
    {
      tableName: "property_history",
    }
  );

  propertyHistory.associate = (models) => {
    propertyHistory.belongsTo(models.property, {
      foreignKey: "propertyId",
      as: "property",
    });
  };

  return propertyHistory;
};
