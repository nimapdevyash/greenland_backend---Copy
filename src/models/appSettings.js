
module.exports = (sequelize, DataTypes) => {
  const appSetting = sequelize.define("appSettings", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement : true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    value: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    updatedBy: {
      type: DataTypes.INTEGER,
    },
  },
  {
    tableName: 'app_setting',
  });

  // appSetting.sync({force: true});

  // appSetting.associate = (models) => {
  //   appSetting.belongsTo(models.user, { 
  //     foreignKey: 'updatedBy',
  //   });
  // }
  
  return appSetting;
}