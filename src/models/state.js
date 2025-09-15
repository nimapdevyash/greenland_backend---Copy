module.exports = (sequelize, DataTypes) => {
  const state = sequelize.define("state", {
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  });

  return state;
}