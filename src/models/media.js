module.exports = (sequelize, DataTypes) => {
  const media = sequelize.define(
    "media",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      propertyId: {
        type: DataTypes.INTEGER,
      },
      mediaId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      serviceProviderId: {
        type: DataTypes.INTEGER,
      }
    },
    {
      tableName: "media",
    }
  );

  media.associate = (models) => {
    media.belongsTo(models.property, {
      foreignKey: "propertyId",
      as: "property",
    });
    media.belongsTo(models.fileUpload, {
      foreignKey: "mediaId",
      as: "propertyImages",
    });
    media.belongsTo(models.fileUpload, {
      foreignKey:"mediaId",
      as: "serviceProviderImages",
    });
    media.belongsTo(models.serviceProvider, {
      foreignKey: "serviceProviderId",
      as: "serviceProviders"
    })

  };
  return media;
};
