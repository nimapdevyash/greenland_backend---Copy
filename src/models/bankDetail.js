module.exports = (sequelize, DataTypes) => {
  const bankDetail = sequelize.define("bankDetail", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    accountHolderName:{
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    bankName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    accountNo: {
      type: DataTypes.STRING(256),
      allowNull: false,
    },
    bankCode:{
        type: DataTypes.STRING(255)
    }
  }, {
    tableName: "bank_detail"
  });

  return bankDetail;
};
