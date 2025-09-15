module.exports = (sequelize, DataTypes) => {
  const advisorDetail = sequelize.define("advisorDetail", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    contactNo: {
      type: DataTypes.STRING(256),
    },
    experience: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
  }, {
    tableName: "advisor_detail"
  });
  return advisorDetail;
};
