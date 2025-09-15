module.exports = (sequelize, DataTypes) => {
  const service = sequelize.define("service", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
    },
    description: {
      type: DataTypes.STRING(255),
    },
    createdBy: {
      type: DataTypes.INTEGER,
    },
  });

  service.associate = (models) => {
    service.belongsTo(models.user, {
      foreignKey: "createdBy",
      as: "creator",
    });

    service.belongsToMany(models.customer, {
      through: models.serviceProvider,
      foreignKey: "serviceId",
      otherKey: "providerId",
      as: "providers",
    });

  service.hasMany(models.serviceProvider, {
      foreignKey: "serviceId",
      as: "serviceProviders",
    });
  };

  return service;
};
