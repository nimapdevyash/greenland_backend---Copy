const bcrypt = require("bcrypt");
const constants = require("../../utils/constants");

module.exports = (sequelize, DataTypes) => {
  const user = sequelize.define("user", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    firstName: {
      type: DataTypes.STRING(50),
    },
    lastName: {
      type: DataTypes.STRING(50),
    },
    addressId: {
      type: DataTypes.INTEGER,
    },
    mobile: {
      type: DataTypes.STRING(50),
    },
    email: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    mitId: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    languageId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    roleId: {
      type: DataTypes.INTEGER,
    }
  });

  user.associate = (models) => {
    user.hasMany(models.userRole, {
      foreignKey: "userId",
      as: "userRole",
    });
    user.belongsTo(models.role, {
      foreignKey: 'roleId',
      as: 'role'
    })
    user.belongsTo(models.language, {
      through: models.serviceProvider,
      foreignKey: "languageId",
    });
    user.belongsTo(models.address, {
      foreignKey: 'addressId',
      as: 'address'
    })
  };
  user.beforeCreate(async (user) => {
    if (user.password) {
      const salt = await bcrypt.genSalt(constants.SALT_ROUNDS);
      const hash = await bcrypt.hash(user.password, salt);
      user.password = hash;
    }
  });

  user.beforeUpdate(async (user) => {
    if (user.changed("password")) {
      const salt = await bcrypt.genSalt(constants.SALT_ROUNDS);
      user.password = await bcrypt.hash(user.password, salt);
    }
  });

  user.prototype.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
  };

  return user;
};
