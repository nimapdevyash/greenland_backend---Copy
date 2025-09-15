module.exports = (sequelize, DataTypes) => {
  const city = sequelize.define("city", {
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    zipcode: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    stateId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  city.associate = (models) => {
    city.belongsTo(models.state, { 
      foreignKey: 'stateId',
    });
  }

  return city;
}