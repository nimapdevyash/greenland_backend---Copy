module.exports = (sequelize, DataTypes) => {
  const emailTemplate = sequelize.define(
    "emailTemplate",
    {
      name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      subject: {
        type: DataTypes.STRING,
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
    },
    {
      tableName: "email_template",
    }
  );

  emailTemplate.associate = (models) => {
    emailTemplate.belongsTo(models.user, { 
      foreignKey: 'updatedBy',
    });
  }
  return emailTemplate;
}