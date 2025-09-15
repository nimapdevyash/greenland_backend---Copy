module.exports = (sequelize, DataTypes) => {
  const address = sequelize.define("address", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    stateId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cityName: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    stateName: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    mainAddress1: {
      type: DataTypes.STRING(500),
    },
    mainAddress2: {
      type: DataTypes.STRING(500),
    },
    street: {
      type: DataTypes.STRING(50),
    },
    zipCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    landMark: {
      type: DataTypes.STRING(100),
      defaultValue: null
    },
    longitude: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    latitude: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  });

  address.associate = (models) => {
    address.belongsTo(models.state, { 
      foreignKey: 'stateId',
    });
    address.belongsTo(models.city, { 
      foreignKey: 'cityId',
    });
  }
  
  return address;
}