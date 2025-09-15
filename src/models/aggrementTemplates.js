module.exports = (sequelize, DataTypes) => {
  const aggrementTemplate = sequelize.define("aggrementTemplates", {
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    html: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    updatedBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName : "aggrement_template"
  });

  aggrementTemplate.associate = (models) => {
    aggrementTemplate.belongsTo(models.user, { 
      foreignKey: 'updatedBy',
    });
  }

  return aggrementTemplate;
}