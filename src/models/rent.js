const moment = require('moment');

module.exports = (sequelize, DataTypes) => {
  const rent = sequelize.define("rent", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    propertyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    renteeId :{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    startDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    endDate: {
        type: DataTypes.DATEONLY,
        allowNull: false 
    }
  });

  rent.associate = (models) => {
    rent.belongsTo(models.property, {
      foreignKey: "propertyId",
      as: "property",
    });
    rent.belongsTo(models.user, {
      foreignKey: "renteeId",
      as: "rentee",
    })
  };

  return rent;
};
