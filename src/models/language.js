module.exports = (sequelize, DataTypes) => {
  const language = sequelize.define("language", {
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    }
  });

  return language;
}