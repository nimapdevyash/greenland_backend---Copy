module.exports = (sequelize, DataTypes) => {
  const serviceSpecialization = sequelize.define("serviceSpecialization", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    serviceId: {
        type: DataTypes.INTEGER,
        allowNull: false,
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
  }, {
    tableName: "service_specialization"
  });

  serviceSpecialization.associate = (models) => {
    serviceSpecialization.belongsTo(models.user, {
      foreignKey: "createdBy",
      as: "creator",
    });
    serviceSpecialization.belongsTo(models.service, {
        foreignKey:"serviceId",
        as:"service"
    })
  };

  return serviceSpecialization;
};
